import { useState } from "react";
import { useCafe } from "../context/CafeContext";
import { createPreorder } from "../services/api";

export default function OrderPreorder() {
  const { cart, total, clearCart, setLastOrderCode } = useCafe();
  const [customerName, setCustomerName] = useState("");
  const [pickupTime, setPickupTime] = useState("");
  const [notes, setNotes] = useState("");
  const [feedback, setFeedback] = useState("");

  const handlePreorder = async (e) => {
    e.preventDefault();
    if (!cart.length) {
      setFeedback("Primero agrega productos al carrito para reservar tu pedido.");
      return;
    }

    try {
      const res = await createPreorder({
        customerName,
        pickupTime,
        notes,
        type: "RESERVA_PEDIDO",
        items: cart.map(({ id, qty }) => ({ productId: id, quantity: qty })),
        total,
      });
      const code = res.orderCode || res.id || "RES-NUEVO";
      setLastOrderCode(code);
      clearCart();
      setCustomerName("");
      setPickupTime("");
      setNotes("");
      setFeedback(`Pedido reservado. Código: ${code}`);
    } catch (err) {
      setFeedback(err.message);
    }
  };

  return (
    <section id="reserva-pedido" className="module-card">
      <h2>Reserva de Pedido</h2>
      <form onSubmit={handlePreorder} className="form-grid">
        <input placeholder="Nombre del cliente" value={customerName} onChange={(e) => setCustomerName(e.target.value)} required />
        <input type="datetime-local" value={pickupTime} onChange={(e) => setPickupTime(e.target.value)} required />
        <input placeholder="Notas (ej. sin azúcar, extra caliente)" value={notes} onChange={(e) => setNotes(e.target.value)} />
        <button type="submit" className="btn">Reservar Pedido</button>
      </form>
      {feedback && <p className="status-msg">{feedback}</p>}
    </section>
  );
}