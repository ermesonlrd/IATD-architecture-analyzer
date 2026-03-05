import { useState, useCallback } from "react";

export interface StoredFile {
  id: string;
  name: string;
  size: number;
  uploadedAt: string;
  data: unknown;
}

const STORAGE_KEY = "json_file_store";

function getAll(): StoredFile[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveAll(files: StoredFile[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(files));
}

export function useJsonStorage() {
  const [files, setFiles] = useState<StoredFile[]>(() => getAll());

  const refresh = useCallback(() => {
    setFiles(getAll());
  }, []);

  const addFile = useCallback((name: string, data: unknown): StoredFile => {
    const newFile: StoredFile = {
      id: crypto.randomUUID(),
      name,
      size: JSON.stringify(data).length,
      uploadedAt: new Date().toISOString(),
      data,
    };
    const updated = [...getAll(), newFile];
    saveAll(updated);
    setFiles(updated);
    return newFile;
  }, []);

  const removeFile = useCallback((id: string) => {
    const updated = getAll().filter((f) => f.id !== id);
    saveAll(updated);
    setFiles(updated);
  }, []);

  const getFileContent = useCallback((id: string): unknown | null => {
    const file = getAll().find((f) => f.id === id);
    return file?.data ?? null;
  }, []);

  const downloadFile = useCallback((file: StoredFile) => {
    const blob = new Blob([JSON.stringify(file.data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = file.name.endsWith(".json") ? file.name : `${file.name}.json`;
    a.click();
    URL.revokeObjectURL(url);    
  }, []);

  const clearAll = useCallback(() => {
    saveAll([]);
    setFiles([]);
  }, []);

  return {
    files,
    addFile,
    removeFile,
    getFileContent,
    downloadFile,
    clearAll,
    refresh,
  };
}
