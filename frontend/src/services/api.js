const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080/api";

const USE_MOCK = import.meta.env.VITE_USE_MOCK === "true";

const mockOrders = new Map();

function wait(ms = 400) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}


// 1. Ventas por carrito (compra directa)
export async function createSaleOrder(payload) {
  const res = await fetch(`${API_URL}/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("No se pudo procesar la venta");
  return res.json(); // Ej: { orderCode: "PED-104", status: "RECIBIDO" }
}

// 2. Reserva de pedido (pedido anticipado / recojo a hora fija)
export async function createPreorder(payload) {
  const res = await fetch(`${API_URL}/orders/preorder`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("No se pudo registrar la reserva de pedido");
  return res.json();
}

// 3. Reserva de mesas
export async function createTableReservation(payload) {
  const res = await fetch(`${API_URL}/reservations`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("No se pudo reservar la mesa");
  return res.json();
}

// 4. Estado del pedido (consulta por código o ID)
export async function getOrderStatus(orderCode) {
  const res = await fetch(`${API_URL}/orders/${encodeURIComponent(orderCode)}`);
  if (!res.ok) throw new Error("Pedido no encontrado");
  return res.json(); // Ej: { orderCode, status: "EN_PREPARACION", updatedAt }
}