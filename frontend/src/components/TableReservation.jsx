import { useState } from "react";
import { createTableReservation } from "../services/api";

export default function TableReservation() {
  const [form, setForm] = useState({
    guestName: "",
    phone: "",
    date: "",
    time: "",
    guests: 2,
  });
  const [feedback, setFeedback] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback("");
    try {
      await createTableReservation({ ...form, guests: Number(form.guests) });
      setFeedback("Mesa reservada con éxito. ¡Te esperamos!");
      setForm({ guestName: "", phone: "", date: "", time: "", guests: 2 });
    } catch (err) {
      setFeedback(err.message);
    }
  };

  return (
    <section id="reservar-mesa" className="module-card">
      <h2>Reservas de Mesas</h2>
      <form onSubmit={handleSubmit} className="form-grid">
        <input name="guestName" placeholder="Tu nombre" value={form.guestName} onChange={handleChange} required />
        <input name="phone" placeholder="Teléfono / WhatsApp" value={form.phone} onChange={handleChange} required />
        <input type="date" name="date" value={form.date} onChange={handleChange} required />
        <input type="time" name="time" value={form.time} onChange={handleChange} required />
        <input type="number" name="guests" min="1" max="12" value={form.guests} onChange={handleChange} required />
        <button type="submit" className="btn">Reservar Mesa</button>
      </form>
      {feedback && <p className="status-msg">{feedback}</p>}
    </section>
  );
}