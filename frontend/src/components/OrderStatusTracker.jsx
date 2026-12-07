import { useEffect, useState } from "react";
import { useCafe } from "../context/CafeContext";
import { getOrderStatus } from "../services/api";

const STATUS_LABELS = {
  RECIBIDO: "Recibido",
  EN_PREPARACION: "En preparación",
  LISTO: "Listo para recoger / entregar",
  ENTREGADO: "Entregado",
};

export default function OrderStatusTracker() {
  const { lastOrderCode } = useCafe();
  const [code, setCode] = useState("");
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (lastOrderCode) setCode(lastOrderCode);
  }, [lastOrderCode]);

  const handleSearch = async (e) => {
    e.preventDefault();
    setError("");
    setOrder(null);
    try {
      const data = await getOrderStatus(code.trim());
      setOrder(data);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section id="estado-pedido" className="module-card">
      <h2>Estado del Pedido</h2>
      <form onSubmit={handleSearch} className="form-inline">
        <input
          placeholder="Ingresa tu código de pedido (ej. PED-104)"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          required
        />
        <button type="submit" className="btn">Consultar</button>
      </form>

      {error && <p className="error-msg">{error}</p>}
      {order && (
        <div className="order-result">
          <p><strong>Código:</strong> {order.orderCode || code}</p>
          <p><strong>Estado:</strong> {STATUS_LABELS[order.status] || order.status}</p>
        </div>
      )}
    </section>
  );
}