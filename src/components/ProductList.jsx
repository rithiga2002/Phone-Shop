import { useState } from "react";
import Product from "./Product";

function ProductList({ setCart }) {

  const [search, setSearch] = useState("");

  const products = [
    { id: 1, name: "iPhone 15", price: "₹80,000", image: "/assets/phone.jpg"},
    { id: 2, name: "Samsung S23", price: "₹70,000", image: "/assets/phone2.jpg"},
    { id: 3, name: "OnePlus 11", price: "₹60,000", image: "/assets/phone3.jpg"},
    { id: 4, name: "Realme GT8", price: "₹78,999", image: "/assets/phone4.jpg"},
    { id: 5, name: "Redmi", price: "₹49,999", image: "/assets/phone5.jpg"},
    { id: 6, name: "Motorola Edge60", price: "₹69,999", image: "/assets/phone6.jpg"},
    { id: 7, name: "Vivo X200 5G", price: "₹77,499", image: "/assets/phone7.jpg"},
    { id: 8, name: "Oppo Reno15 5G", price: "₹59,999", image: "/assets/phone8.jpg"},
    { id: 9, name: "Asus ROG 9 Pro 5G", price: "₹78,999", image: "/assets/phone9.jpg"},
    { id: 10, name: "Poco M8 5G",  price: "₹17,499", image: "/assets/phone10.jpg"},
    { id: 11, name: "Infinix note50s", price: "₹17,999", image: "/assets/phone11.jpg"},
    { id: 12, name: "iQOO Z10x5G", price: "₹14,999", image: "/assets/phone12.jpg"}

  ];


  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Our Products</h1>

      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Search product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "10px",
            width: "250px",
            borderRadius: "5px",
            border: "1px solid #ccc"
          }}
        />
      </div>

      {/* Products */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "30px",
          flexWrap: "wrap",
          padding: "20px"
        }}
      >
        {filteredProducts.length > 0 ? (
          filteredProducts.map((p) => (
            <Product key={p.id} product={p} setCart={setCart} />
          ))
        ) : (
          <h2>No products found </h2>
        )}
      </div>
    </div>
  );
}

export default ProductList;