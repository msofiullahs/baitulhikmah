function wrapText(context, text, width) {
  const lines = [];

  for (const paragraph of text.split(/\r?\n/)) {
    let line = '';
    for (const word of paragraph.trim().split(/\s+/)) {
      const candidate = line ? `${line} ${word}` : word;
      if (context.measureText(candidate).width <= width) {
        line = candidate;
        continue;
      }

      if (line) lines.push(line);
      line = '';
      for (const character of word) {
        if (context.measureText(line + character).width > width) {
          lines.push(line);
          line = '';
        }
        line += character;
      }
    }
    lines.push(line);
  }

  return lines;
}

export async function downloadTableImage({ title, subtitle, columns, rows, filename }) {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  const margin = 24;
  const cellWidth = 190;
  const padding = 12;
  const lineHeight = 22;
  const dataFont = '16px sans-serif';
  const headerFont = 'bold 16px sans-serif';
  const tableWidth = cellWidth * columns.length;
  const tableTop = 98;

  context.font = dataFont;
  const wrappedRows = rows.map(row => row.map(cell => wrapText(context, cell || '–', cellWidth - 2 * padding)));
  const heights = wrappedRows.map(row => Math.max(...row.map(cell => cell.length)) * lineHeight + 2 * padding);
  const headerHeight = 44;
  const height = tableTop + headerHeight + heights.reduce((total, rowHeight) => total + rowHeight, 0) + margin;

  // Keep the bitmap inside the canvas limits of mobile browsers.
  const scale = Math.min(2, 4096 / height, Math.sqrt(16000000 / ((tableWidth + 2 * margin) * height)));
  if (scale < 0.75) throw new Error('Table exceeds the image size limit');

  canvas.width = Math.ceil((tableWidth + 2 * margin) * scale);
  canvas.height = Math.ceil(height * scale);
  context.scale(scale, scale);
  context.textBaseline = 'top';
  context.fillStyle = '#fff';
  context.fillRect(0, 0, canvas.width / scale, canvas.height / scale);
  context.fillStyle = '#1f2937';
  context.font = 'bold 28px sans-serif';
  context.fillText(title, margin, margin);
  context.font = dataFont;
  context.fillText(subtitle, margin, 62);

  let top = tableTop;
  function drawRow(cells, rowHeight, background, foreground, font) {
    context.font = font;
    cells.forEach((lines, index) => {
      const left = margin + index * cellWidth;
      context.fillStyle = background;
      context.fillRect(left, top, cellWidth, rowHeight);
      context.strokeStyle = '#d1d5db';
      context.strokeRect(left, top, cellWidth, rowHeight);
      context.fillStyle = foreground;
      lines.forEach((line, lineIndex) => context.fillText(line, left + padding, top + padding + lineIndex * lineHeight));
    });
    top += rowHeight;
  }

  drawRow(columns.map(column => [column]), headerHeight, '#0d5c3e', '#fff', headerFont);
  wrappedRows.forEach((row, index) => drawRow(row, heights[index], index % 2 ? '#f3f4f6' : '#fff', '#1f2937', dataFont));

  const image = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
  if (!image) throw new Error('PNG encoding failed');

  const url = URL.createObjectURL(image);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
