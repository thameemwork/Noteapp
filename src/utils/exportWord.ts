import { Document, Paragraph, TextRun, HeadingLevel, BorderStyle, Packer } from "docx";
import { saveAs } from "file-saver";
import type { Note } from "../types";

function stripHtml(html: string) {
  const tmp = document.createElement("div");
  tmp.innerHTML = html;
  return tmp.textContent || tmp.innerText || "";
}

export async function exportNoteToWord(note: Note) {
  const children: Paragraph[] = [];

  // Title
  children.push(
    new Paragraph({
      children: [
        new TextRun({
          text: note.title,
          bold: true,
          size: 52,
          color: "111827",
          font: "Calibri",
        }),
      ],
      heading: HeadingLevel.HEADING_1,
      spacing: { after: 200 },
      border: {
        bottom: { style: BorderStyle.SINGLE, size: 6, color: "2563EB" },
      },
    })
  );

  // Spacer
  children.push(new Paragraph({ spacing: { after: 100 } }));

  // Description
  const plainText = stripHtml(note.description || "No description");
  const descLines = plainText.split("\n");
  for (const line of descLines) {
    children.push(
      new Paragraph({
        children: [
          new TextRun({
            text: line,
            size: 24,
            color: "374151",
            font: "Calibri",
          }),
        ],
        spacing: { after: 80, line: 360 },
      })
    );
  }

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 },
          },
        },
        children,
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const safeName = note.title.replace(/[^a-zA-Z0-9 ]/g, "").trim().replace(/\s+/g, "_");
  saveAs(blob, `${safeName || "note"}.docx`);
}
