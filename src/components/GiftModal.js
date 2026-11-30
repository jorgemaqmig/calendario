import React, { useEffect, useRef, useState } from "react";
import "./GiftModal.css";

const SPARKLE_ITEMS = [
  { id: 1, symbol: "✨", x: "-45px", y: "-30px", delay: "0.2s", size: "1.3rem" },
  { id: 2, symbol: "⭐", x: "50px", y: "-35px", delay: "0.25s", size: "1.2rem" },
  { id: 3, symbol: "✦", x: "-65px", y: "-15px", delay: "0.3s", size: "1.0rem" },
  { id: 4, symbol: "✨", x: "65px", y: "-20px", delay: "0.22s", size: "1.2rem" },
  { id: 5, symbol: "❄️", x: "-25px", y: "-40px", delay: "0.35s", size: "1.1rem" },
  { id: 6, symbol: "✦", x: "30px", y: "-38px", delay: "0.28s", size: "1.0rem" },
  { id: 7, symbol: "💛", x: "0px", y: "-42px", delay: "0.32s", size: "1.1rem" },
];

const resolveImageUrl = (img) => {
  if (!img) return "";
  if (
    typeof img !== "string" ||
    img.startsWith("http://") ||
    img.startsWith("https://") ||
    img.startsWith("data:") ||
    img.startsWith("blob:")
  ) {
    return img;
  }
  const cleanPath = img.startsWith("/") ? img.slice(1) : img;
  const publicUrl = process.env.PUBLIC_URL || "";
  return publicUrl ? `${publicUrl}/${cleanPath}` : `/${cleanPath}`;
};

const GiftModal = ({ gift, onClose }) => {
  const modalRef = useRef(null);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [animationKey, setAnimationKey] = useState(0);
  const imageUrl = resolveImageUrl(gift.image);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const handleBackdropClick = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      onClose();
    }
  };

  const handleReplay = (e) => {
    e.stopPropagation();
    setAnimationKey((prev) => prev + 1);
  };

  return (
    <div className="letter-modal-overlay" onClick={handleBackdropClick}>
      <div
        key={animationKey}
        className="letter-scene opening-animation"
        ref={modalRef}
        style={{
          "--letter-accent": gift.boxColor || gift.color || "#7e1a1c",
          "--ribbon-color": gift.ribbonColor || "#e4c676",
        }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="letter-title"
      >
        {/* Destellos y partículas mágicas de la apertura */}
        <div className="gift-opening-burst" aria-hidden="true">
          <div className="opening-light-beam" />
          {SPARKLE_ITEMS.map((item) => (
            <span
              key={item.id}
              className="opening-sparkle"
              style={{
                "--target-x": item.x,
                "--target-y": item.y,
                "--anim-delay": item.delay,
                fontSize: item.size,
              }}
            >
              {item.symbol}
            </span>
          ))}
        </div>

        {/* Caja de regalo con tapa que se abre disparada hacia arriba */}
        <div className="gift-modal-box-back" aria-hidden="true">
          <div className="gift-modal-lid-popping">
            <div className="modal-lid-ribbon" />
            <div className="modal-lid-bow">
              <span className="lid-bow-knot" />
            </div>
          </div>
        </div>

        {/* LA CARTA QUE EMERGE DE LA CAJA DE REGALO */}
        <article className="letter-sheet">
          {/* Botón cerrar carta en la esquina superior derecha */}
          <button
            className="letter-close-btn"
            onClick={onClose}
            aria-label="Cerrar y guardar carta"
            title="Cerrar carta"
          >
            ✕
          </button>

          {/* Encabezado postal de la carta */}
          <header className="letter-header">

            <div className="letter-day-badge">
              <span className="badge-flourish">✦</span>
              <span className="badge-text">Día {gift.day} de Diciembre</span>
              <span className="badge-flourish">✦</span>
            </div>
          </header>

          {/* Saludo personalizado de la carta */}
          <div className="letter-greeting">
            {gift.greeting || "Para mi persona favorita,"}
          </div>

          {/* Título del regalo */}
          <h2 className="letter-gift-title" id="letter-title">
            <span className="gift-title-text">{gift.title}</span>
          </h2>

          {/* Fotografía / Imagen del regalo estilo Polaroid */}
          {gift.image && (
            <figure className="letter-photo-frame">
              <div className="photo-washi-tape" aria-hidden="true" />
              <div className="photo-container">
                {!imageLoaded && !imageError && (
                  <div className="photo-placeholder-loading">
                    <span>Cargando recuerdo... ✨</span>
                  </div>
                )}
                {!imageError ? (
                  <img
                    src={imageUrl}
                    alt={gift.title}
                    className={`letter-photo-img ${imageLoaded ? "loaded" : "loading"}`}
                    onLoad={() => setImageLoaded(true)}
                    onError={() => setImageError(true)}
                  />
                ) : (
                  <div className="photo-placeholder-fallback">
                    <span className="fallback-emoji">{gift.emoji}</span>
                    <span className="fallback-text">{gift.title}</span>
                  </div>
                )}
              </div>
              <figcaption className="photo-caption">
                Calendario Adviento • Día {gift.day}
              </figcaption>
            </figure>
          )}

          {/* Cuerpo y descripción del regalo */}
          <div className="letter-body-text">
            <p className="letter-paragraph">{gift.description}</p>
          </div>

          {/* Despedida, firma, botón de reabrir y sello de lacre */}
          <footer className="letter-footer">
            <div className="letter-signoff">
              <span className="signoff-phrase">Te quiero mucho,</span>
              <span className="signoff-signature">Jorge</span>
            </div>

            {/* Zona inferior derecha: Botón Reabrir + Sello de lacre con el número del día */}
            <div className="letter-footer-actions">
              <button
                className="letter-replay-btn"
                onClick={handleReplay}
                title="Volver a abrir el regalo"
                aria-label="Repetir animación de apertura"
              >
                <span className="replay-label">Volver a abrir</span>
              </button>

              <div className="letter-wax-seal" aria-hidden="true" title={`Día ${gift.day}`}>
                <div className="letter-wax-inner">
                  <span>{gift.day}</span>
                </div>
              </div>
            </div>
          </footer>
        </article>
      </div>
    </div>
  );
};

export default GiftModal;
