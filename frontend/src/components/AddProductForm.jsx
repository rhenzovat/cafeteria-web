import { useEffect, useState } from "react";
import { useCafe } from "../context/CafeContext";

export default function AddProductForm({ isOpen, onClose }) {
  const { addProduct } = useCafe();
  const [form, setForm] = useState({
    name: "",
    category: "Café",
    price: "",
    description: "",
  });
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanName = form.name.trim();
    const cleanDescription = form.description.trim();
    if (!cleanName || !cleanDescription) return;

    addProduct({
      ...form,
      name: cleanName,
      description: cleanDescription,
    });

    setFeedback(`"${cleanName}" fue agregado a la carta.`);
    setForm({ name: "", category: "Café", price: "", description: "" });
    onClose();
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={onClose}
    >
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 id="modal-product-title">Agregar Producto a la Carta</h2>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Cerrar ventana"
          >
            
          </button>
        </div>

        <form onSubmit={handleSubmit} className="form-grid">
          <input
            name="name"
            placeholder="Nombre del producto (ej. Mocha Blanco)"
            value={form.name}
            onChange={handleChange}
            required
          />

          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="modal-select"
          >
            <option value="Café">Café</option>
            <option value="Fríos">Fríos</option>
            <option value="Repostería">Repostería</option>
          </select>

          <input
            type="number"
            step="0.50"
            min="1"
            name="price"
            placeholder="Precio en S/ (ej. 12.50)"
            value={form.price}
            onChange={handleChange}
            required
          />

          <input
            name="description"
            placeholder="Descripción breve"
            value={form.description}
            onChange={handleChange}
            required
          />

          <button type="submit" className="btn">
            Guardar en la Carta
          </button>
        </form>

        {feedback && <p className="status-msg">{feedback}</p>}
      </div>
    </div>
  );
}