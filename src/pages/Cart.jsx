function Cart({ cart }) {
  return (
    <div style={{ textAlign: "center" }}>
      <h1>🛒 Your Cart</h1>

      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        cart.map((item, index) => (
          <div key={index}>
            <img src={item.image} alt={item.name} width="100" />
            <h3>{item.name}</h3>
            <p>{item.price}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default Cart;