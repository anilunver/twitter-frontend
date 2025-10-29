import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      //Backend @RequestBody User user bekliyor
      const res = await axios.post("http://localhost:3000/login", {
        email: form.email,
        password: form.password,
      });

      alert("Giriş başarılı! Kullanıcı ID: " + res.data.id);
      localStorage.setItem("userId", res.data.id);
      setTimeout(() => navigate("/tweets"), 100);
    } catch (err) {
      console.error(err);
      alert("Giriş başarısız: " + (err.response?.data?.message || "Hata"));
    }
  };

  return (
    <div>
      <h3>Giriş Yap</h3>
      <form onSubmit={handleSubmit}>
        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />
        <br />
        <input
          name="password"
          type="password"
          placeholder="Şifre"
          value={form.password}
          onChange={handleChange}
        />
        <br />
        <button type="submit">Giriş Yap</button>
      </form>
    </div>
  );
}
export default Login;
