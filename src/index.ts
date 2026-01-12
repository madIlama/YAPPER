import { Hono } from 'hono';
import { getCookie, setCookie } from 'hono/cookie';

// Import UI Templates
import { Layout } from './ui/layout';
import { LoginPage, ChangePasswordPage } from './ui/auth';
import { AdminDashboard } from './ui/admin';
import { PlayerApp } from './ui/app';

type Bindings = { DB: D1Database };

const app = new Hono<{ Bindings: Bindings }>();

// --- Helpers ---
async function hashPassword(password: string): Promise<string> {
  const msgBuffer = new TextEncoder().encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
  return Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, '0')).join('');
}

// --- Middleware ---
const authMiddleware = async (c: any, next: any) => {
  const session = getCookie(c, 'session_user');
  if (!session) return c.redirect('/login');
  
  const user = await c.env.DB.prepare('SELECT * FROM users WHERE username = ?').bind(session).first();
  // Force password change if flag is set
  if (user?.is_initial_password === 1 && !c.req.path.includes('/change-password')) {
    return c.redirect('/change-password');
  }
  await next();
};

// ==========================================
// 1. PUBLIC ROUTES
// ==========================================

// Serve the Main App
app.get('/', (c) => c.html(Layout(PlayerApp(), 'YAPPER')));

// API: Get Questions (for AlpineJS)
app.get('/api/questions', async (c) => {
  const { results } = await c.env.DB.prepare('SELECT * FROM questions ORDER BY created_at DESC').all();
  // Decode JSON content
  const data = results.map((r: any) => ({ ...r, content: JSON.parse(r.content) }));
  return c.json(data);
});

// ==========================================
// 2. AUTH ROUTES (HTMX)
// ==========================================

app.get('/login', (c) => c.html(Layout(LoginPage(), 'YAPPER Login')));

app.post('/login', async (c) => {
  const { username, password } = await c.req.parseBody();
  const user = await c.env.DB.prepare('SELECT * FROM users WHERE username = ?').bind(username).first();
  
  if (!user || await hashPassword(password as string) !== user.password_hash) {
    return c.html('<article class="pico-background-red-600" style="color:white; padding:10px;">❌ Invalid credentials</article>', 401);
  }

  setCookie(c, 'session_user', username as string, { httpOnly: true, secure: true, maxAge: 86400 });
  c.header('HX-Redirect', user.is_initial_password ? '/change-password' : '/admin');
  return c.text('Login success');
});

app.get('/change-password', (c) => c.html(Layout(ChangePasswordPage(), 'Update Password')));

app.post('/change-password', async (c) => {
  const session = getCookie(c, 'session_user');
  if (!session) return c.redirect('/login');

  const { new_password } = await c.req.parseBody();
  const newHash = await hashPassword(new_password as string);

  await c.env.DB.prepare('UPDATE users SET password_hash = ?, is_initial_password = 0 WHERE username = ?')
    .bind(newHash, session).run();

  c.header('HX-Redirect', '/admin');
  return c.text('Updated');
});

// ==========================================
// 3. ADMIN DASHBOARD
// ==========================================

app.use('/admin/*', authMiddleware);

app.get('/admin', (c) => c.html(Layout(AdminDashboard(), 'YAPPER Admin')));

app.post('/admin/ingest', async (c) => {
  try {
    const body = await c.req.parseBody();
    const items = JSON.parse(body.json_data as string);
    if (!Array.isArray(items)) throw new Error("JSON must be an array []");

    const stmt = c.env.DB.prepare('INSERT INTO questions (type, content) VALUES (?, ?)');
    const batch = items.map((item: any) => 
      stmt.bind(item.type || 'quiz', JSON.stringify(item.content || item))
    );
    const res = await c.env.DB.batch(batch);
    
    return c.html(`
      <article class="pico-background-green-600" style="color:white; padding:10px;">
        ✅ Imported ${res.length} items.
      </article>
    `);
  } catch (e: any) {
    return c.html(`<article class="pico-background-red-600" style="color:white; padding:10px;">❌ Error: ${e.message}</article>`);
  }
});

app.post('/admin/reset', async (c) => {
  await c.env.DB.prepare('DELETE FROM questions').run();
  return c.html('<button disabled class="secondary">Database Cleared</button>');
});

export default app;
