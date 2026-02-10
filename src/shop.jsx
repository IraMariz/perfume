import { useState } from "react";
import { FaShoppingCart, FaEye, FaTrash, FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Shop() {
  const navigate = useNavigate(); // Back button
  const [selectedPerfume, setSelectedPerfume] = useState(null);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  // Sample luxury perfume data
  const perfumes = [
    {
      id: 1,
      name: "Chanel No.5",
      price: 7999,
      category: "Women",
      image: "/src/assets/perfume/chanel5.jpg",
    },
    {
      id: 2,
      name: "Dior Sauvage",
      price: 8999,
      category: "Men",
      image: "/src/assets/perfume/dior_sauvage.jpg",
    },
    {
      id: 3,
      name: "Tom Ford Black Orchid",
      price: 12999,
      category: "Unisex",
      image: "/src/assets/perfume/tomford_blackorchid.jpg",
    },
    {
      id: 4,
      name: "Jo Malone Peony & Blush",
      price: 6999,
      category: "Women",
      image: "/src/assets/perfume/jo_malone.jpg",
    },
  ];

  // Add to cart function
  const addToCart = (perfume) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === perfume.id);
      if (existing) {
        return prev.map((item) =>
          item.id === perfume.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...perfume, qty: 1 }];
    });
  };

  // Remove from cart
  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );

  return (
    <div className="container py-5 text-white" style={{ fontFamily: "'Cinzel', serif" }}>
      {/* 🔙 BACK BUTTON */}
      <button
        className="btn mb-4"
        onClick={() => navigate(-1)}
        style={{
          borderColor: "#d4af37",
          color: "#d4af37",
          background: "transparent",
        }}
        onMouseOver={(e) =>
          (e.currentTarget.style.background = "rgba(212,175,55,0.1)")
        }
        onMouseOut={(e) => (e.currentTarget.style.background = "transparent")}
      >
        <FaArrowLeft className="me-2" />
        Back
      </button>

      {/* HEADER */}
      <div className="d-flex justify-content-between align-items-center mb-5">
        <h2 className="fw-bold" style={{ color: "#d4af37" }}>
          Luxury Perfumes
        </h2>

        <button
          className="btn"
          style={{
            position: "relative",
            background: "linear-gradient(90deg, #d4af37, #ffffff)",
            color: "#000",
            fontWeight: 600,
          }}
          onClick={() => setShowCart(true)}
        >
          <FaShoppingCart />
          {cart.length > 0 && (
            <span
              style={{
                position: "absolute",
                top: "-5px",
                right: "-5px",
                background: "#000",
                color: "#d4af37",
                borderRadius: "50%",
                padding: "2px 6px",
                fontSize: "0.75rem",
              }}
            >
              {cart.length}
            </span>
          )}
        </button>
      </div>

      {/* PERFUME LIST */}
      <div className="row">
        {perfumes.map((perfume) => (
          <div key={perfume.id} className="col-md-4 mb-4">
            <div
              style={{
                background: "linear-gradient(145deg, #1c1c1c, #2a2a2a)",
                borderRadius: "16px",
                padding: "25px",
                transition: "transform 0.3s, box-shadow 0.3s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-8px)";
                e.currentTarget.style.boxShadow =
                  "0 15px 30px rgba(212,175,55,0.5), 0 0 15px rgba(255,255,255,0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <span
                style={{
                  fontSize: "0.75rem",
                  background: "#d4af37",
                  color: "#000",
                  padding: "4px 10px",
                  borderRadius: "20px",
                }}
              >
                {perfume.category}
              </span>

              <h5 className="mt-3">{perfume.name}</h5>
              <p className="fw-bold" style={{ color: "#ffffff" }}>
                ₱{perfume.price.toLocaleString()}
              </p>

              <div className="d-flex gap-2">
                <button
                  className="btn btn-outline-light w-50"
                  onClick={() => setSelectedPerfume(perfume)}
                >
                  <FaEye /> View
                </button>

                <button
                  className="btn"
                  style={{
                    background: "linear-gradient(90deg, #d4af37, #ffffff)",
                    color: "#000",
                    fontWeight: 600,
                    width: "50%",
                  }}
                  onClick={() => addToCart(perfume)}
                  onMouseOver={(e) =>
                    (e.currentTarget.style.boxShadow =
                      "0 5px 15px rgba(212,175,55,0.6)")
                  }
                  onMouseOut={(e) => (e.currentTarget.style.boxShadow = "none")}
                >
                  <FaShoppingCart /> Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* IMAGE MODAL */}
      {selectedPerfume && (
        <Modal onClose={() => setSelectedPerfume(null)}>
          <h5 className="text-center">{selectedPerfume.name}</h5>
          <img
            src={selectedPerfume.image}
            alt=""
            style={{ width: "100%", borderRadius: "12px" }}
          />
          <p
            className="text-center fw-bold"
            style={{ color: "#d4af37", marginTop: "10px" }}
          >
            ₱{selectedPerfume.price.toLocaleString()}
          </p>
        </Modal>
      )}

      {/* CART MODAL */}
      {showCart && (
        <Modal onClose={() => setShowCart(false)}>
          <h5 className="mb-3 text-center" style={{ color: "#d4af37" }}>
            Your Cart
          </h5>

          {cart.length === 0 && <p className="text-center">Cart is empty</p>}

          {cart.map((item) => (
            <div
              key={item.id}
              className="d-flex align-items-center justify-content-between mb-3"
            >
              <img
                src={item.image}
                alt=""
                style={{ width: "60px", borderRadius: "8px" }}
              />

              <div>
                <p className="mb-0">{item.name}</p>
                <small>
                  ₱{item.price.toLocaleString()} × {item.qty}
                </small>
              </div>

              <button
                className="btn btn-sm btn-outline-danger"
                onClick={() => removeFromCart(item.id)}
              >
                <FaTrash />
              </button>
            </div>
          ))}

          {cart.length > 0 && (
            <p
              className="fw-bold text-center"
              style={{ color: "#ffffff", marginTop: "15px" }}
            >
              Total: ₱{totalPrice.toLocaleString()}
            </p>
          )}
        </Modal>
      )}
    </div>
  );
}

/* 🔥 REUSABLE MODAL */
function Modal({ children, onClose }) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.85)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "#2a2a2a",
          padding: "20px",
          borderRadius: "16px",
          width: "90%",
          maxWidth: "400px",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
        <button
          className="btn btn-outline-light w-100 mt-3"
          onClick={onClose}
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default Shop;
