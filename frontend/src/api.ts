export interface Want {
  id: number;
  phrase: string;
  count: number;
  created_at: string;
  last_said_at: string;
}

const API_BASE = '/api';

export const api = {
  async getWants(): Promise<Want[]> {
    const response = await fetch(`${API_BASE}/wants`);
    if (!response.ok) {
      throw new Error('Failed to fetch wants');
    }
    return response.json();
  },

  async addWant(phrase: string): Promise<Want> {
    const response = await fetch(`${API_BASE}/wants`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ phrase }),
    });
    if (!response.ok) {
      throw new Error('Failed to add want');
    }
    return response.json();
  },

  async deleteWant(id: number): Promise<void> {
    const response = await fetch(`${API_BASE}/wants/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error('Failed to delete want');
    }
  },
};
