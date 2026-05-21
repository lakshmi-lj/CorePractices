import { useState } from "react";

const ValidateEmail = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const validateEmail = () => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (emailPattern.test(email)) {
      setMessage("Valid Email Address");
    } else {
      setMessage("Invalid Email Address");
    }
  };
  return (
    <div style={{ padding: "30px" }}>
      <h1>Email Validation Form</h1>

      <input
        type="text"
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{
          padding: "10px",
          width: "300px",
          marginRight: "10px",
        }}
      />

      <button onClick={validateEmail}>Validate</button>

      <h3>{message}</h3>
    </div>
  );
};

export default ValidateEmail;
