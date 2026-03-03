"use client";

import { StoredFile } from "@/lib/useJsonStorage";

interface JsonFileListProps {
  files: StoredFile[];
  onDownload: (file: StoredFile) => void;
  onRemove: (id: string) => void;
  onClearAll: () => void;
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleString("pt-BR", {
    day: "2-digit", month: "2-digit", year: "numeric",
    hour: "2-digit", minute: "2-digit",
  });
}

export default function JsonFileList({ files, onDownload, onRemove, onClearAll }: JsonFileListProps) {
  if (files.length === 0) {
    return (
      <p className="text-muted text-center py-4 mb-0">
        📂 Nenhum arquivo armazenado ainda.
      </p>
    );
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-2">
        <small className="text-muted">
          {files.length} arquivo{files.length !== 1 ? "s" : ""}
        </small>
        <button className="btn btn-link btn-sm text-danger p-0" onClick={onClearAll}>
          Apagar todos
        </button>
      </div>

      <ul className="list-group">
        {files.map((file) => (
          <li
            key={file.id}
            className="list-group-item d-flex align-items-center gap-3"
          >
            <div className="flex-grow-1 overflow-hidden">
              <div className="fw-semibold text-truncate">{file.name}</div>
              <small className="text-muted">
                {formatSize(file.size)} &middot; {formatDate(file.uploadedAt)}
              </small>
            </div>
            <div className="d-flex gap-1 flex-shrink-0">
              <button
                className="btn btn-outline-primary btn-sm"
                onClick={() => onDownload(file)}
                title="Download (JSON)"
              >
                ⬇ JSON
              </button>
              <button
                className="btn btn-outline-danger btn-sm"
                onClick={() => onRemove(file.id)}
                title="Apagar"
              >
                ✕
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
