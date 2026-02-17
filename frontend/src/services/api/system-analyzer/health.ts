import { API_BASE_URL } from '@/lib/config';

export async function getSystemHealth() {
  const res = await fetch(`${API_BASE_URL}/api/v1/health/`, {
    cache: 'no-store', 
  });

  if (!res.ok) {
    throw new Error('Falha ao verificar saúde do sistema');
  }

  return res.json();
}
