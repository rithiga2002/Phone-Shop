import { useLocation } from "react-router-dom";

const Checkout = () => {
  const location = useLocation();
  const product = location.state?.product;

  if (!product) return <h2>No product selected</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Checkout</h2>

      <img src={product.image} alt="" width="200" />

      <h3>{product.name}</h3>
      <p>Price: ₹{product.price}</p>

      <h3>Total: ₹{product.price}</h3>

      <button
        style={{
          backgroundColor: "green",
          color: "white",
          padding: "10px",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer"
        }}
        onClick={() => alert("Order placed successfully!")}
      >
        Place Order
      </button>
    </div>
  );
};

export default Checkout;