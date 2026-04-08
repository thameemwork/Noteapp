import { jsPDF } from "jspdf";
import type { Note } from "../types";

function stripHtml(html: string) {
  const tmp = document.createElement("div");
  tmp.innerHTML = html;
  return tmp.textContent || tmp.innerText || "";
}

export function exportNotesToPDF(notes: Note[]) {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();

  doc.setFontSize(22);
  doc.text("My Notes", pageWidth / 2, 20, { align: "center" });

  let y = 35;

  notes.forEach((note, i) => {
    if (y > 260) {
      doc.addPage();
      y = 20;
    }

    // Title
    doc.setFontSize(14);
    doc.setTextColor(0);
    doc.text(`${i + 1}. ${note.title}`, 14, y);
    y += 7;

    // Description
    if (note.description) {
      doc.setFontSize(10);
      doc.setTextColor(60);
      const lines = doc.splitTextToSize(stripHtml(note.description), pageWidth - 28);
      doc.text(lines, 14, y);
      y += lines.length * 5;
    }

    y += 6;

    // Separator
    doc.setDrawColor(220);
    doc.line(14, y - 4, pageWidth - 14, y - 4);
  });

  doc.save("notes-export.pdf");
}
