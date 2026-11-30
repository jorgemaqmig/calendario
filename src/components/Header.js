import React from "react";
import "./Header.css";

const Header = ({ onOpenCountdown }) => {
  return (
    <header className="header">
      <div className="header-decoration">
        <span className="ornament">✦</span>
        <span className="ornament star">❄</span>
        <span className="ornament">✦</span>
      </div>
      <h1 className="header-title">
        <span className="title-line">Calendario de</span>
        <span className="title-accent">Adviento</span>
      </h1>
      <p className="header-subtitle">
        DICIEMBRE 2026
      </p>

      {onOpenCountdown && (
        <button
          className="header-countdown-pill"
          onClick={onOpenCountdown}
          title="Ver cuenta atrás y regalo de hoy"
        >
          <span>Cartel de bienvenida</span>
        </button>
      )}

      <div className="header-decoration bottom">
        <span className="ornament">✦</span>
        <span className="ornament star">❄</span>
        <span className="ornament">✦</span>
      </div>
    </header>
  );
};

export default Header;
