import express from "express";
import cors from "cors";
import { readDatabase, writeDatabase } from "./db.js";

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());

const generateOrderCode = (type) =>
  `${type}-${Date.now().toString().slice(-6)}-${Math.floor(Math.random() * 10)}`;

app.get("/api/health", (req, res) => {
  const database = readDatabase();
  res.json({
    status: "ok",
    message: "Backend de Aroma & Grano funcionando",
    orders: database.orders.length,
    reservations: database.reservations.length,
  });
});

app.post("/api/reservations", (req, res) => {
  const { guestName, phone, date, time, guests } = req.body;

  if (!guestName || !phone || !date || !time || !guests) {
    return res.status(400).json({
      error: "Completa nombre, teléfono, fecha, hora y número de personas.",
    });
  }

  const reservation = {
    id: `RES-${Date.now()}`,
    guestName: String(guestName).trim(),
    phone: String(phone).trim(),
    date,
    time,
    guests: Number(guests),
    status: "CONFIRMADA",
    createdAt: new Date().toISOString(),
  };

  const database = readDatabase();
  database.reservations.push(reservation);
  writeDatabase(database);

  res.status(201).json(reservation);
});

app.post("/api/orders", (req, res) => {
  const { customerName, items, total } = req.body;

  if (!customerName || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({
      error: "Ingresa el nombre del cliente y al menos un producto.",
    });
  }

  const order = {
    id: `ORD-${Date.now()}`,
    orderCode: generateOrderCode("PED"),
    customerName: String(customerName).trim(),
    type: "VENTA_CARRITO",
    items,
    total: Number(total),
    status: "RECIBIDO",
    createdAt: new Date().toISOString(),
  };

  const database = readDatabase();
  database.orders.push(order);
  writeDatabase(database);

  res.status(201).json(order);
});

app.post("/api/orders/preorder", (req, res) => {
  const { customerName, pickupTime, notes, items, total } = req.body;

  if (!customerName || !pickupTime || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({
      error: "Ingresa el nombre, hora de recojo y al menos un producto.",
    });
  }

  const order = {
    id: `ORD-${Date.now()}`,
    orderCode: generateOrderCode("RES"),
    customerName: String(customerName).trim(),
    pickupTime,
    notes: notes || "",
    type: "RESERVA_PEDIDO",
    items,
    total: Number(total),
    status: "RECIBIDO",
    createdAt: new Date().toISOString(),
  };

  const database = readDatabase();
  database.orders.push(order);
  writeDatabase(database);

  res.status(201).json(order);
});

app.get("/api/orders/:orderCode", (req, res) => {
  const database = readDatabase();
  const order = database.orders.find(
    (item) => item.orderCode === req.params.orderCode
  );

  if (!order) {
    return res.status(404).json({ error: "Pedido no encontrado" });
  }

  res.json(order);
});

app.listen(PORT, () => {
  console.log(`Backend iniciado en http://localhost:${PORT}`);
});