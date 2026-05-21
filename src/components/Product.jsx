import { useNavigate } from "react-router-dom";

function Product({ product, setCart }) {
  const navigate = useNavigate();

  const handleBuyNow = (e) => {
  e.stopPropagation();
  navigate("/checkout", { state: { product } });
};

  return (
    <div
      onClick={() => navigate(`/product/${product.id}`)}
      style={{
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: "15px",
        width: "220px",
        backgroundColor: "pink",
        boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
        textAlign: "center",
        cursor: "pointer"
      }}
    >
      <img
        src={product.image}
        alt={product.name}
        style={{
          width: "100%",
          height: "150px",
          objectFit: "cover",
          borderRadius: "8px"
        }}
      />

      <h3>{product.name}</h3>

      <p style={{ color: "green", fontWeight: "bold" }}>
        ₹{product.price}
      </p>

      <button
        onClick={(e) => {
          e.stopPropagation();
          setCart((prev) => [...prev, product]);
        }}
        style={{
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          padding: "8px 12px",
          borderRadius: "5px",
          cursor: "pointer",
          marginRight: "10px"
        }}
      >
        Add to Cart
      </button>

      <button
        onClick={handleBuyNow}
        style={{
          backgroundColor: "green",
          color: "white",
          border: "none",
          padding: "8px 12px",
          borderRadius: "5px",
          cursor: "pointer"
        }}
      >
        Buy Now
      </button>
    </div>
  );
}

export default Product;