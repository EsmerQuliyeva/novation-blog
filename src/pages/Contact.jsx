import React, { useState } from "react";
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";
import { Link } from "react-router-dom";
import "./Contact.css";

const Contact = () => {
  const [formStatus, setFormStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    try {
      const response = await fetch("https://formspree.io/f/mzdaezwg", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setFormStatus("Mesajınız göndərildi!");
        e.target.reset();
      } else {
        setFormStatus("Xəta baş verdi, zəhmət olmasa yenidən cəhd edin.");
      }
    } catch (error) {
      setFormStatus("Xəta baş verdi, zəhmət olmasa yenidən cəhd edin.");
    }
  };

  return (
    <div className="contact-container">
      <div className="contact-container-detail">
        <h2>Bizimlə əlaqə</h2>
        <span>Mesaj göndər</span>
        <p>
          Novation ilə əlaqə saxlamaq üçün, suallarınızı və ya təkliflərinizi
          <br />
          bizə göndərə bilərsiniz, biz hər zaman sizə dəstək olmağa hazırıq.
        </p>

        <form className="contact-detail-input" onSubmit={handleSubmit}>
          <div className="contact-names">
            <div className="contact-name">
              <label>Ad</label>
              <input
                type="text"
                name="name"
                placeholder="Adınızı daxil edin"
                required
              />
            </div>
            <div className="contact-name">
              <label>Soyad</label>
              <input
                type="text"
                name="surname"
                placeholder="Soyadınızı daxil edin"
                required
              />
            </div>
          </div>
          <div className="contact-single">
            <label>E-poçt</label>
            <input
              type="email"
              name="email"
              placeholder="E-poçtunuzu daxil edin"
              required
            />
          </div>
          <div className="contact-single">
            <label>Mesajınız</label>
            <textarea
              name="message"
              placeholder="Mesajınızı bura daxil edin"
              required
            />
          </div>
          <button type="submit">Daxil et</button>
          {formStatus && <p className="form-status">{formStatus}</p>}
        </form>
      </div>

      <div className="contact-map-detail">
        <div className="map-wrapper">
          <iframe
            title="Novation Office Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d178013.48473525443!2d49.690149090376366!3d40.39473700796155!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40307d6bd6211cf9%3A0x343f6b5e7ae56c6b!2z0JHQsNC60YM!5e1!3m2!1sru!2saz!4v1747425121907!5m2!1sru!2saz"
            width="600"
            height="450"
            style={{ border: "0", borderRadius: "10px" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="map-frame"
          ></iframe>
        </div>

        <div className="follow-part">
          <h4>Bizi izləyin</h4>
          <p>Bizi izləyin və yeniliklərdən ilk Siz xəbərdar olun</p>
          <div className="contact-social-network-tools">
            <Link>
              <FaTwitter className="contact-social-network-tool" />
            </Link>
            <Link>
              <FaInstagram className="contact-social-network-tool" />
            </Link>
            <Link>
              <FaFacebook className="contact-social-network-tool" />
            </Link>
            <Link>
              <FaLinkedin className="contact-social-network-tool" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
