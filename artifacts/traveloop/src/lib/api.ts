const BASE = "/api";

function getToken(): string | null {
  try {
    return localStorage.getItem("traveloop_jwt");
  } catch {
    return null;
  }
}

function setToken(token: string) {
  localStorage.setItem("traveloop_jwt", token);
}

function clearToken() {
  localStorage.removeItem("traveloop_jwt");
}

async function request<T>(
  method: string,
  path: string,
  body?: unknown,
): Promise<T> {
  const token = getToken();
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    let msg = `HTTP ${res.status}`;
    try {
      const json = await res.json() as { error?: string };
      if (json.error) msg = json.error;
    } catch {
      // ignore
    }
    throw new Error(msg);
  }

  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

export type ApiUser = { id: string; name: string; email: string };

export type ApiTrip = {
  id: string;
  title: string;
  destination: string;
  startDate: string;
  endDate: string;
  status: "Upcoming" | "Past" | "Draft";
  budget: number;
  spent: number;
  coverGradient: string;
  coverColor: string;
  createdAt: string;
};

export const api = {
  auth: {
    register: (name: string, email: string, password: string) =>
      request<{ token: string; user: ApiUser }>("POST", "/auth/register", { name, email, password }),

    login: (email: string, password: string) =>
      request<{ token: string; user: ApiUser }>("POST", "/auth/login", { email, password }),

    me: () => request<{ user: ApiUser }>("GET", "/auth/me"),
  },

  trips: {
    list: () => request<{ trips: ApiTrip[] }>("GET", "/trips"),
    get: (id: string) => request<{ trip: ApiTrip }>("GET", `/trips/${id}`),
    create: (data: Omit<ApiTrip, "id" | "createdAt" | "spent">) =>
      request<{ trip: ApiTrip }>("POST", "/trips", data),
    update: (id: string, data: Partial<ApiTrip>) =>
      request<{ trip: ApiTrip }>("PUT", `/trips/${id}`, data),
    delete: (id: string) => request<void>("DELETE", `/trips/${id}`),
  },

  token: { get: getToken, set: setToken, clear: clearToken },
};
