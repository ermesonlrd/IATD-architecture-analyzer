"use server";
import { API_BASE_URL } from "@/lib/config";
import type { ActionState } from "@/features/system-analyzer/types";
import { Agent, setGlobalDispatcher } from "undici";

setGlobalDispatcher(new Agent({
  headersTimeout: 480_000,
  bodyTimeout: 480_000,
  connectTimeout: 480_000,
}));

const allowedImageMimeTypes: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
};

const allowedMimeTypes = {
  ...allowedImageMimeTypes,
  ".json": "application/json",
};

// Helpers
function validateFile(file: File, mimeTypes: Record<string, string>): string | null {
  if (!file || file.size === 0) return "Por favor, envie um arquivo válido.";
  if (!Object.values(mimeTypes).includes(file.type))
    return "Formato inválido. Apenas .png, .jpg, .jpeg, .webp, .gif e .json são permitidos.";
  return null;
}

function handleError(error: unknown): ActionState {
  console.log("Erro no backend:", error);
  if (error instanceof Error) return { success: false, message: error.message };
  return { success: false, message: "Erro desconhecido" };
}

async function fetchBackend(endpoint: string, formData: FormData): Promise<ActionState> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: "POST",
    body: formData,
    cache: "no-store",  
  });  

  if (!response.ok) throw new Error(`Erro no backend: ${response.statusText}`);

  const data = await response.json();
  return { success: true, data };
}

// Actions
export async function analyzeImageAction(
  prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const file = formData.get("file") as File;
  const error = validateFile(file, allowedImageMimeTypes);
  if (error) return { success: false, message: error };

  try {
    return await fetchBackend("/api/v1/system-analyzer/analyze-image", formData);
  } catch (error) {
    return handleError(error);
  }
}

export async function analyzeJsonAction(
  prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const file = formData.get("file") as File;
  const error = validateFile(file, { ".json": "application/json" });
  if (error) return { success: false, message: error };

  try {
    const fileContent = await file.text();
    try {
      JSON.parse(fileContent);
    } catch {
      return { success: false, message: "O arquivo enviado não é um JSON válido." };
    }

    return await fetchBackend("/api/v1/system-analyzer/analyze-json", formData);
  } catch (error) {
    return handleError(error);
  }
}

export async function analyzeFileAction(
  prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const file = formData.get("file") as File;
  const error = validateFile(file, allowedMimeTypes);
  if (error) return { success: false, message: error };

  try {
    if (file.type === "application/json") {
      const fileContent = await file.text();
      try {
        const data = JSON.parse(fileContent);
        return { success: true, data };
      } catch {
        return { success: false, message: "O arquivo enviado não é um JSON válido." };
      }
    }

    return await fetchBackend("/api/v1/system-analyzer/analyze-image", formData);
  } catch (error) {
    return handleError(error);
  }
}