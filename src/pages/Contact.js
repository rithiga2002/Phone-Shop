function Contact() {
  return (
    <div style={{ padding: "30px", textAlign: "center" }}>
      <h1>Contact Us</h1>

      <p>Have any questions? Reach out to us 👇</p>

      <p>📧 Email: myshop@gmail.com</p>
      <p>📞 Phone: +91 9876543210</p>
      <p>📍 Location: Chennai, India</p>

      <br />

      <button
        style={{
          padding: "10px 20px",
          background: "#222",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Send Message
      </button>
    </div>
  );
}

export default Contact;