import React, { useState } from "react";
import "./Comment.css";

const Comment = () => {
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState(""); // Uğur/Xəta mesajı üçün

  const handleSubmit = async (e) => {
    e.preventDefault(); // səhifənin reload olmasını dayandırır

    const formData = new FormData();
    formData.append("message", message);

    try {
      const response = await fetch("https://formspree.io/f/mzdaezwg", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setStatus("Mesajınız göndərildi! Təşəkkürlər 😊");
        setMessage(""); // textarea təmizlənir
      } else {
        setStatus("Xəta baş verdi. Zəhmət olmasa yenidən cəhd edin.");
      }
    } catch (error) {
      setStatus("Xəta baş verdi. Zəhmət olmasa yenidən cəhd edin.");
    }
  };

  return (
    <div className="comment-container">
      <h2>Rəyiniz bizim üçün dəyərlidir. Təklif və şərhlərinizi paylaşın</h2>
      <p>Yenilikləri birbaşa gələnlər qutunuza alın</p>

      <form className="comment-user" onSubmit={handleSubmit}>
        <textarea
          name="message"
          className="comment-textarea"
          placeholder="Rəy və təkliflərinizi yazın"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />
        <button type="submit" className="comment-user-btn">
          Göndər
        </button>
      </form>

      {status && <p className="comment-status">{status}</p>}
    </div>
  );
};

export default Comment;
