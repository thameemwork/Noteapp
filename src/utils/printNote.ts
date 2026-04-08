import type { Note } from "../types";

export function printNote(note: Note) {
  const win = window.open("", "_blank", "width=800,height=600");
  if (!win) return;

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>${note.title} - NoteApp</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 40px; color: #1f2937; }
        .title { font-size: 26px; font-weight: 700; color: #111827; border-bottom: 2px solid #2563eb; padding-bottom: 16px; margin-bottom: 20px; }
        .description { line-height: 1.7; font-size: 15px; color: #374151; padding: 20px; background: #f9fafb; border-radius: 8px; border: 1px solid #e5e7eb; min-height: 100px; }
        @media print {
          body { padding: 20px; }
        }
      </style>
    </head>
    <body>
      <div class="title">${note.title}</div>
      <div class="description">${note.description || '<em style="color:#9ca3af">No description</em>'}</div>
      <script>window.onload = function() { window.print(); }</script>
    </body>
    </html>
  `;

  win.document.write(html);
  win.document.close();
}
