import { html } from 'hono/html';

export const Layout = (content: any, title: string) => html`
<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  
  <!-- CSS Framework (Class-less) -->
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@picocss/pico@1/css/pico.min.css">
  
  <!-- JS Libraries -->
  <script src="https://unpkg.com/htmx.org@1.9.10"></script>
  <script src="https://cdn.jsdelivr.net/npm/alpinejs@3.x.x/dist/cdn.min.js"></script>

  <style>
    /* Minimal custom CSS for things Pico doesn't cover */
    .flashcard { min-height: 250px; display: flex; flex-direction: column; align-items: center; justify-content: center; cursor: pointer; border: 1px solid #333; transition: all 0.2s; }
    .flashcard:hover { border-color: #555; transform: translateY(-2px); }
    .correct { background-color: #2d4031 !important; border-color: #43a047 !important; }
    .wrong { background-color: #4a2c2c !important; border-color: #e53935 !important; }
  </style>
</head>
<body>
  <main class="container">
    ${content}
  </main>
</body>
</html>
`;
