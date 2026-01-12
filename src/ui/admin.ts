import { html } from 'hono/html';

export const AdminDashboard = () => html`
  <nav>
    <ul><li><strong>🐕 YAPPER Admin</strong></li></ul>
    <ul>
      <li><a href="/" target="_blank">View Site</a></li>
      <li><a href="/login" onclick="document.cookie='session_user=; path=/; max-age=0'">Logout</a></li>
    </ul>
  </nav>

  <div class="grid">
    <article>
      <header>📥 Feed the Yapper (Upload JSON)</header>
      <p>Paste your AI Slop below.</p>
      <form hx-post="/admin/ingest" hx-target="#result" hx-swap="innerHTML">
        <textarea name="json_data" style="height: 200px; font-family: monospace;" placeholder='[{"type":"quiz", ...}]'></textarea>
        <button type="submit">Upload</button>
      </form>
      <div id="result"></div>
    </article>

    <article>
      <header>⚠ Purge Data</header>
      <p>Delete all questions.</p>
      <button class="secondary" hx-post="/admin/reset" hx-confirm="Are you sure you want to delete everything?">Reset Database</button>
    </article>
  </div>
`;
