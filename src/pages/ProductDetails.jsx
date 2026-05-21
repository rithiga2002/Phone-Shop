import { useParams } from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();

  const products = [
    { id: 1, name: "iPhone 15", price: "₹80,000", image: "/assets/phone.jpg"},
    { id: 2, name: "Samsung S23", price: "₹70,000", image: "/assets/phone2.jpg"},
    { id: 3, name: "OnePlus 11", price: "₹60,000", image: "/assets/phone3.jpg"},
    { id: 4, name: "Realme GT8", price: "₹78,999", image: "/assets/phone4.jpg"},
    { id: 5, name: "Redmi 5G", price: "₹49,999", image: "/assets/phone5.jpg"},
    { id: 6, name: "Motorola Edge60", price: "₹69,999", image: "/assets/phone6.jpg"},
    { id: 7, name: "Vivo X200 5G", price: "₹77,499", image: "/assets/phone7.jpg"},
    { id: 8, name: "Oppo Reno15 5G", price: "₹59,999", image: "/assets/phone8.jpg"},
    { id: 9, name: "Asus ROG 9 Pro 5G", price: "₹78,999", image: "/assets/phone9.jpg"},
    { id: 10, name: "Poco M8 5G",  price: "₹17,499", image: "/assets/phone10.jpg"},
    { id: 11, name: "Infinix note50s", price: "₹17,999", image: "/assets/phone11.jpg"},
    { id: 12, name: "iQOO Z10x5G", price: "₹14,999", image: "/assets/phone12.jpg"}
  ];

  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return <h2>Product not found</h2>;
  }

  return (
    <div style={{ padding: "30px", textAlign: "center" }}>
      <h1>Product Details</h1>

      <img
        src={product.image}
        alt={product.name}
        style={{ width: "300px", borderRadius: "10px" }}
      />

      <h2>{product.name}</h2>

      <p style={{ color: "green", fontSize: "20px" }}>
        ₹{product.price}
      </p>
      <p>{product.desc}</p>

      <p>This is a high quality laptop with best performance.</p>
    </div>
  );
}

export default ProductDetails;