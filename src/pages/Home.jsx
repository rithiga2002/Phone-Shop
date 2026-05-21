import ProductList from "../components/ProductList";

function Home({ setCart }) {
  return (
    <div>
      <h1>Our Products</h1>
      <ProductList setCart={setCart} />
    </div>
  );
}

export default Home;