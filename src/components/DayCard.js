import React from "react";
import "./DayCard.css";

const WEEKDAYS = [
  "Domingo", "Lunes", "Martes", "Miércoles",
  "Jueves", "Viernes", "Sábado"
];

const getDayOfWeek = (day) => {
  const year = new Date().getFullYear();
  const date = new Date(year, 11, day);
  return WEEKDAYS[date.getDay()];
};

const DayCard = ({
  gift,
  isUnlocked,
  isOpened,
  isNextToUnlock = false,
  countdown = "",
  onClick,
  isSpecial = false,
}) => {
  const weekday = getDayOfWeek(gift.day);

  const cardClass = [
    "gift-box-card",
    isSpecial ? "special-day" : "",
    isUnlocked ? "unlocked" : "locked",
    isOpened ? "opened" : "",
    isNextToUnlock ? "is-next" : "",
  ].filter(Boolean).join(" ");

  return (
    <div className={`day-gift-wrapper ${isSpecial ? "special-wrapper" : ""}`}>
      {/* ── DÍA Y NÚMERO ENCIMA DEL REGALO ── */}
      <div className="day-gift-header">
        <span className="day-gift-weekday">{weekday}</span>
        <span className="day-gift-number">{gift.day}</span>
      </div>

      {/* ── CAJA DE REGALO DEBAJO ── */}
      <div
        className={cardClass}
        onClick={isUnlocked ? onClick : undefined}
        role="button"
        tabIndex={isUnlocked ? 0 : -1}
        onKeyDown={(e) => isUnlocked && e.key === "Enter" && onClick()}
        aria-label={`${weekday} ${gift.day}${
          isUnlocked
            ? isOpened
              ? " - Regalo abierto"
              : " - ¡Regalo listo para abrir!"
            : isNextToUnlock
            ? ` - Próximo regalo (abre a las 09:00 en ${countdown})`
            : " - Bloqueado"
        }`}
        style={{
          "--box-color": gift.boxColor || "#7e1a1c",
          "--lid-color": gift.lidColor || "#5e1214",
          "--ribbon-color": gift.ribbonColor || "#e4c676",
        }}
      >
        {/* Moño clásico de regalo en la parte superior */}
        <div className="gift-box-bow" aria-hidden="true">
          <div className="bow-loop bow-loop-left" />
          <div className="bow-knot" />
          <div className="bow-loop bow-loop-right" />
          <div className="bow-ribbon-tail bow-tail-left" />
          <div className="bow-ribbon-tail bow-tail-right" />
        </div>

        {/* Tapa de la caja de regalo */}
        <div className="gift-box-lid" aria-hidden="true">
          <div className="lid-ribbon-vertical" />
        </div>

        {/* Cintas cruzadas del paquete de regalo */}
        <div className="gift-ribbon-v" aria-hidden="true" />
        <div className="gift-ribbon-h" aria-hidden="true" />

        {/* Centro de la caja de regalo */}
        <div className="gift-box-body">
          <div className="gift-box-center-area">
            {isUnlocked && isOpened ? (
              /* Ya se ha abierto: muestra el emoji del regalo */
              <div className="gift-status-tag opened-tag">
                <span className="gift-mini-emoji">{gift.emoji}</span>
                <span className="status-text">Abierto</span>
              </div>
            ) : isUnlocked ? (
              /* Desbloqueado: listo para abrir */
              <div className="gift-status-tag ready-tag">
                <span className="sparkle-dot">✨</span>
                <span className="status-text">¡Abrir!</span>
              </div>
            ) : isNextToUnlock ? (
              /* Próximo día a desbloquear: cuenta atrás a las 09:00 AM */
              <div className="next-countdown-badge">
                <span className="countdown-label">ABRIR EN</span>
                <span className="countdown-digits">{countdown || "..."}</span>
              </div>
            ) : (
              /* Días bloqueados posteriores */
              <div className="gift-status-tag locked-tag">
                <span className="status-text">Bloqueado</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DayCard;
