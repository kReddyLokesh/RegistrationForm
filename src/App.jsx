import "./App.css";
import { useState } from "react";

function Form() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    age: "",
    password: "",
    repassword: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const formSubmitted = (e) => {
    e.preventDefault();

    if (
      !form.name ||
      !form.email ||
      !form.age ||
      !form.password ||
      !form.repassword
    ) {
      alert("Please fill all the fields.");
      return;
    }

    if (form.name.length < 3) {
      alert("Name should contain at least 3 characters.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(form.email)) {
      alert("Enter a valid email.");
      return;
    }

    if (form.age < 18 || form.age > 60) {
      alert("Age should be between 18 and 60.");
      return;
    }

    if (form.password.length < 8) {
      alert("Password should be at least 8 characters.");
      return;
    }

    if (form.password !== form.repassword) {
      alert("Passwords do not match.");
      return;
    }

    alert("Form Submitted Successfully!");
  };

  return (
    <form onSubmit={formSubmitted}>
      <h2>Registration Form</h2>

      <input
        type="text"
        name="name"
        placeholder="Enter your name"
        value={form.name}
        onChange={handleChange}
      />

      <input
        type="email"
        name="email"
        placeholder="Enter your email"
        value={form.email}
        onChange={handleChange}
      />

      <input
        type="number"
        name="age"
        placeholder="Enter your age"
        value={form.age}
        onChange={handleChange}
      />

      <input
        type="password"
        name="password"
        placeholder="Enter password"
        value={form.password}
        onChange={handleChange}
      />

      <input
        type="password"
        name="repassword"
        placeholder="Re-enter password"
        value={form.repassword}
        onChange={handleChange}
      />

      <div className="buttons">
        <button type="submit">Submit</button>
        <button type="reset">Reset</button>
      </div>
    </form>
  );
}

export default Form;