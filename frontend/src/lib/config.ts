export const API_BASE_URL = process.env.API_BASE_URL;

// Opcional: Fail-fast para garantir que a aplicação não suba sem a config
if (!API_BASE_URL) {
  throw new Error('A variável de ambiente API_BASE_URL não está definida.');
}