const BASE_URL = "http://localhost:5000/api";

const handleResponse = async (response) => {
  if (!response.ok) {
    let errorMsg = "Something went wrong";
    try {
      const errData = await response.json();
      errorMsg = errData.message || errorMsg;
    } catch (e) {
      // JSON parsing failed
    }
    throw new Error(errorMsg);
  }
  return response.json();
};

export const api = {
  // Authentication
  login: async (username, password) => {
    const res = await fetch(`${BASE_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    return handleResponse(res);
  },

  register: async (username, email, password, role = "student") => {
    const res = await fetch(`${BASE_URL}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, email, password, role }),
    });
    return handleResponse(res);
  },

  // Predictions
  predict: async (data) => {
    const res = await fetch(`${BASE_URL}/predict`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  // History & Metrics
  getHistory: async (userId = null) => {
    const url = userId ? `${BASE_URL}/history?user_id=${userId}` : `${BASE_URL}/history`;
    const res = await fetch(url);
    return handleResponse(res);
  },

  getRankings: async () => {
    const res = await fetch(`${BASE_URL}/rankings`);
    return handleResponse(res);
  },

  getAnalytics: async () => {
    const res = await fetch(`${BASE_URL}/analytics`);
    return handleResponse(res);
  },

  // CSV Dataset Upload
  uploadCsv: async (file) => {
    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch(`${BASE_URL}/upload-csv`, {
      method: "POST",
      body: formData, // FormData automatically sets multipart/form-data headers
    });
    return handleResponse(res);
  },
};
