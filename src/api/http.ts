const API_BASE_URL = "https://tech-test-backend.dwsbrazil.io";

export async function apiGet<T>(endpoint: string): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`);

  if (!response.ok) {
    throw new Error(`Error: ${endpoint}`);
  }

  return response.json();
}
