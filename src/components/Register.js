import React, { useState } from "react";
import axios from "axios";

//Kullanıcı kayıt formu
function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:3000/register", form);
      alert("Kayıt başarılı: " + res.data.name);
    } catch (err) {
      alert("Kayıt başarısız: " + err.response.data.message);
    }
  };

  return (
    <div>
      <h3>Kayıt Ol</h3>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Ad" onChange={handleChange} /><br />
        <input name="email" placeholder="Email" onChange={handleChange} /><br />
        <input name="password" type="password" placeholder="Şifre" onChange={handleChange} /><br />
        <button type="submit">Kayıt Ol</button>
      </form>
    </div>
  );
}

export default Register;