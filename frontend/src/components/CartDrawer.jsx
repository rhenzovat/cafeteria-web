import { useState } from "react";
import { useCafe } from "../context/CafeContext";
import { createSaleOrder } from "../services/api";

export default function CartDrawer() {
  const { cart, total, updateQty, clearCart, setLastOrderCode } = useCafe();
  const [customerName, setCustomerName] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (!cart.length) return;

    setSubmitting(true);
    setMessage("");
    try {
      const response = await createSaleOrder({
        customerName,
        type: "VENTA_CARRITO",
        items: cart.map(({ id, qty, price }) => ({ productId: id, quantity: qty, price })),
        total,
      });

      const code = response.orderCode || response.id || "PED-NUEVO";
      setLastOrderCode(code);
      clearCart();
      setCustomerName("");
      setMessage(`Venta registrada. Código de seguimiento: ${code}`);
    } catch (err) {
      setMessage(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="carrito" className="module-card">
      <h2>Ventas por Carrito</h2>
      {cart.length === 0 ? (
        <p>Tu carrito está vacío. Agrega productos desde la carta.</p>
      ) : (
        <form onSubmit={handleCheckout}>
          {cart.map((item) => (
            <div key={item.id} className="cart-row">
              <span>{item.name} (S/ {Number(item.price).toFixed(2)})</span>
              <div>
                <button type="button" onClick={() => updateQty(item.id, -1)}>-</button>
                <span> {item.qty} </span>
                <button type="button" onClick={() => updateQty(item.id, 1)}>+</button>
              </div>
            </div>
          ))}
          <p><strong>Total: S/ {total.toFixed(2)}</strong></p>
          <input
            type="text"
            placeholder="Nombre del cliente"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            required
          />
          <button type="submit" className="btn" disabled={submitting}>
            {submitting ? "Procesando..." : "Confirmar Venta"}
          </button>
        </form>
      )}
      {message && <p className="status-msg">{message}</p>}
    </section>
  );
}