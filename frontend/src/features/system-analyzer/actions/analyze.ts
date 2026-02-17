"use server";
import { API_BASE_URL } from "@/lib/config";
import type { ActionState } from "@/features/system-analyzer/types";

export async function analyzeImageAction(formData: FormData) {
  const file = formData.get("file");
  if (!file) {
    return { success: false, message: "Nenhum arquivo enviado." };
  }

  try {
    const response = await fetch(
      `${API_BASE_URL}/api/v1/system-analyzer/analyze-image`,
      {
        method: "POST",
        body: formData,
        // cache: 'no-store' // Importante se não quiser cache da resposta
      },
    );

    if (!response.ok) {
      throw new Error(`Erro no backend: ${response.statusText}`);
    }

    const data = await response.json();
    return { success: true, data }; // Retorna os dados para o componente
  } catch (error: unknown) {
    console.error("Erro na action analyzeImage:", error);

    if (error instanceof Error) {
      return { success: false, message: error.message };
    }

    return { success: false, message: "Erro desconhecido" };
  }
}

// export async function analyzeJsonAction(jsonData: unknown) {
//   try {
//     const response = await fetch(
//       `${API_BASE_URL}/api/v1/system-analyzer/analyze-json`,
//       {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(jsonData),
//       },
//     );

//     if (!response.ok) {
//       throw new Error("Erro ao analisar JSON");
//     }

//     const data = await response.json();
//     return { success: true, data };
//   } catch (error: unknown) {
//     console.error("Erro na action analyzeImage:", error);

//     if (error instanceof Error) {
//       return { success: false, message: error.message };
//     }

//     return { success: false, message: "Erro desconhecido" };
//   }
// }

export async function analyzeJson(jsonData: unknown) {
  await new Promise((res) => setTimeout(res, 3000));

  return { success: true, jsonData };
}

export async function analyzeJsonAction(
  prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const file = formData.get("file") as File;

  // 1. Validação básica no servidor
  if (!file || file.size === 0) {
    return { success: false, message: "Por favor, envie um arquivo válido." };
  }

  try {
    // 2. Ler o texto do arquivo (Isso agora acontece no Servidor, não no Cliente)
    const fileContent = await file.text();
    let jsonData;

    try {
      jsonData = JSON.parse(fileContent);
    } catch (e) {
      return {
        success: false,
        message: "O arquivo enviado não é um JSON válido.",
      };
    }

    // 3. Enviar para o Backend Java/Python
    // const response = await fetch(`${API_BASE_URL}/api/v1/system-analyzer/analyze-json`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify(jsonData),
    // });

    // if (!response.ok) {
    //   throw new Error(`Erro do backend: ${response.statusText}`);
    // }

    // const data = await response.json();
    // return { success: true, data };    

    return { success: true, data: jsonData };
  } catch (error: unknown) {
    console.error("Erro na action analyzeImage:", error);

    if (error instanceof Error) {
      return { success: false, message: error.message };
    }

    return { success: false, message: "Erro desconhecido" };
  }
}
