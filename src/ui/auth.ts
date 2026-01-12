import { html } from 'hono/html';

export const LoginPage = () => html`
  <article class="grid">
    <div>
      <hgroup>
        <h1>YAPPER</h1>
        <h2>Sign In</h2>
      </hgroup>
      
      <form hx-post="/login" hx-swap="innerHTML" hx-target="#error-msg">
        <label>Username <input type="text" name="username" required></label>
        <label>Password <input type="password" name="password" required></label>
        <button type="submit">Login</button>
      </form>
      
      <div id="error-msg"></div>
    </div>
  </article>
`;

export const ChangePasswordPage = () => html`
  <article style="border: 2px solid #e53935;">
    <header style="color:#e53935;">🔒 Security Alert</header>
    <p>You are using a default password. Please update it now.</p>
    <form hx-post="/change-password">
      <label>New Password <input type="password" name="new_password" required></label>
      <button type="submit">Update Password</button>
    </form>
  </article>
`;
