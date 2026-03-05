"use client";

import Button from "react-bootstrap/Button";
import { BsPrinter } from "react-icons/bs";

interface PrintButtonProps {
  contentIds: string[];
  label?: string;
  variant?: string;
}

export default function PrintButton({
  contentIds,
  label = "Imprimir",
  variant = "outline-primary",
}: PrintButtonProps) {
  const handlePrint = () => {
    const contents = contentIds
      .map((id) => document.getElementById(id)?.innerHTML)
      .filter(Boolean)
      .join('<hr style="margin: 2rem 0">');

    if (!contents) return;

    const html = `
      <html lang="pt-br">
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1">
          <title>Bootstrap demo</title>
          <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous">
        </head>
        <body>
          <main>          
          ${contents}
          </main>
          <script>window.onload = () => { window.print(); window.close(); }<\/script>
        </body>
      </html>
    `;

    const blob = new Blob([html], { type: "text/html; charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const win = window.open(url, "_blank");
    win?.addEventListener("beforeunload", () => URL.revokeObjectURL(url));
  };

  return (
    <Button variant={variant} onClick={handlePrint}>
      <BsPrinter /> {label}
    </Button>
  );
}