import { useState } from "react";
import { CafeProvider, useCafe } from "./context/CafeContext";
import CartDrawer from "./components/CartDrawer";
import TableReservation from "./components/TableReservation";
import OrderPreorder from "./components/OrderPreorder";
import OrderStatusTracker from "./components/OrderStatusTracker";
import AddProductForm from "./components/AddProductForm";
// import cafeImg from "./assets/cafe.jpg";
import cafe2Img from "./assets/cafe2.jpg";

function CafeNavbar({onOpenAddProduct}) {
  const { cart } = useCafe();
  const [menuOpen, setMenuOpen] = useState(false);

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="logo">Aroma &amp; Grano</div>

      <button
        type="button"
        className="menu-toggle"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label="Menú"
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
        <a href="#menu" onClick={closeMenu}>Carta</a>
        <a href="#carrito" onClick={closeMenu}>Carrito ({totalItems})</a>
        <a href="#reserva-pedido" onClick={closeMenu}>Reservar Pedido</a>
        <a href="#reservar-mesa" onClick={closeMenu}>Reservar Mesa</a>
        <a href="#estado-pedido" onClick={closeMenu}>Estado</a>
        <button
          type="button"
          className="nav-btn"
          onClick={() => {
            closeMenu();
            onOpenAddProduct();
          }}
        >
          + Producto
        </button>
      </nav>
    </header>
  );
}

function CafeMenuGrid() {
  const { products, addToCart } = useCafe();
  const [selectedCategory, setSelectedCategory] = useState("Todos");

  const categories = ["Todos", "Café", "Fríos", "Repostería"];
  const filtered =
    selectedCategory === "Todos"
      ? products
      : products.filter((item) => item.category === selectedCategory);

  return (
    <section id="menu" className="container section-block">
      <h2>Nuestra Carta</h2>

      <div className="filter-bar">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`filter-btn ${selectedCategory === cat ? "active" : ""}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="menu-grid">
        {filtered.map((item) => (
          <article key={item.id} className="menu-card">
            <div>
              <span className="badge">{item.category}</span>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
            </div>
            <div className="card-footer">
              <span className="price">S/ {Number(item.price).toFixed(2)}</span>
              <button
                type="button"
                className="btn-sm"
                onClick={() => addToCart(item)}
              >
                + Agregar
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function App() {
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  return (
    <CafeProvider>
      <CafeNavbar onOpenAddProduct={() => setIsProductModalOpen(true)}/>

      <main>
        <section
          className="hero"
          style={{
            backgroundImage: `linear-gradient(rgba(25, 14, 13, 0.72), rgba(25, 14, 13, 0.72)), url(${cafe2Img})`,
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
        >
          <div className="hero-content">
            <h1>Café de especialidad, pedidos y mesas en un solo lugar</h1>
            <p>
              Arma tu carrito, reserva tu pedido o separa tu mesa y sigue el estado de tu orden al instante.
            </p>
            <a href="#menu" className="btn">Explorar Carta</a>
          </div>
        </section>

        <CafeMenuGrid onOpenAddProduct={() => setIsProductModalOpen(true)}/>

        <section className="container section-block">
          <h2>Pedidos, Reservas y Gestión</h2>
          <div className="operations-grid">
            <CartDrawer />
            <OrderPreorder />
            <TableReservation />
            <OrderStatusTracker />
            <AddProductForm />
          </div>
        </section>
      </main>

      <AddProductForm
        isOpen={isProductModalOpen}
        onClose={() => setIsProductModalOpen(false)}
      />

      <footer className="footer">
        <p>Aroma &amp; Grano • Atención todos los días</p>
      </footer>
    </CafeProvider>
  );
}