
export const API_BASE_URL = 'http://192.168.0.105:3000';

export async function testBackend() {
  try {
    const response = await fetch(`${API_BASE_URL}/`);

    if (!response.ok) {
      throw new Error('Backend connection failed');
    }

    const data = await response.json();

    console.log('Backend connected:', data);

    return data;
  } catch (error) {
    console.log('Backend error:', error);
    throw error;
  }
}
