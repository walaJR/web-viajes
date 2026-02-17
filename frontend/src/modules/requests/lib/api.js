export const getRequests = async () => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/requests`, { cache: "no-store" });
  if (!res.ok) throw new Error("Error listando solicitudes");
  return res.json();
};

export const createRequest = async (payload) => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/requests`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || "Error creando solicitud");
  }
  return res.json();
};

export const deleteRequest = async (id) => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/requests/${id}`, { method: "DELETE" });
  if (!res.ok && res.status !== 204) throw new Error("Error eliminando solicitud");
};