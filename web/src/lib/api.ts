const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api";

async function request(endpoint: string, options: RequestInit = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const headers = new Headers(options.headers);
  if (!headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  // Auth tokens are handled by httpOnly cookies on the backend
  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || "Something went wrong");
  }

  return response.json();
}

export const api = {
  auth: {
    login: (data: any) => request("/auth/login", { method: "POST", body: JSON.stringify(data) }),
    signup: (data: any) => request("/auth/signup", { method: "POST", body: JSON.stringify(data) }),
    logout: () => request("/auth/logout", { method: "POST" }),
    me: () => request("/auth/me"),
  },
  content: {
    generate: (type: string, data: any) => request(`/content/${type}`, { method: "POST", body: JSON.stringify(data) }),
    history: () => request("/content/history"),
  },
  billing: {
    getSubscription: () => request("/billing/subscription"),
    createCheckout: () => request("/billing/create-checkout-session", { method: "POST" }),
  },
};
