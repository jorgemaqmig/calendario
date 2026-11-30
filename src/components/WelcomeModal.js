import React, { useState, useEffect } from "react";
import "./WelcomeModal.css";

const WelcomeModal = ({
  gifts,
  unlockedDays,
  openedDays,
  onOpenGift,
  onClose,
}) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isAllUnlocked: false,
    nextTargetDay: null,
  });

  const [spainInfo, setSpainInfo] = useState({
    day: null,
    month: null,
    year: null,
    hour: null,
  });

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      // Hora española actual
      const spainTime = new Date(
        now.toLocaleString("en-US", { timeZone: "Europe/Madrid" })
      );
      const currentYear = spainTime.getFullYear();
      const currentMonth = spainTime.getMonth(); // 11 = Dic
      const currentDay = spainTime.getDate();
      const currentHour = spainTime.getHours();

      setSpainInfo({
        day: currentDay,
        month: currentMonth,
        year: currentYear,
        hour: currentHour,
      });

      // Determinar la fecha objetivo del próximo desbloqueo a las 9:00 AM hora española
      let targetDate = null;
      let targetDayNumber = null;

      if (currentMonth < 11) {
        // Antes de diciembre: objetivo es el 1 de diciembre a las 9:00
        targetDate = new Date(currentYear, 11, 1, 9, 0, 0);
        targetDayNumber = 1;
      } else if (currentMonth === 11) {
        if (currentDay < 1) {
          targetDate = new Date(currentYear, 11, 1, 9, 0, 0);
          targetDayNumber = 1;
        } else if (currentDay <= 25) {
          if (currentHour < 9) {
            // Hoy todavía no son las 9:00 AM: el próximo desbloqueo es HOY a las 9:00
            targetDate = new Date(currentYear, 11, currentDay, 9, 0, 0);
            targetDayNumber = currentDay;
          } else {
            // Hoy ya pasaron las 9:00 AM
            if (currentDay < 25) {
              // El próximo es mañana a las 9:00 AM
              targetDate = new Date(currentYear, 11, currentDay + 1, 9, 0, 0);
              targetDayNumber = currentDay + 1;
            } else {
              // Ya se desbloqueó el día 25
              setTimeLeft({
                days: 0,
                hours: 0,
                minutes: 0,
                seconds: 0,
                isAllUnlocked: true,
                nextTargetDay: 25,
              });
              return;
            }
          }
        } else {
          // Pasado el 25 de diciembre
          setTimeLeft({
            days: 0,
            hours: 0,
            minutes: 0,
            seconds: 0,
            isAllUnlocked: true,
            nextTargetDay: 25,
          });
          return;
        }
      } else {
        // Año posterior a diciembre
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          isAllUnlocked: true,
          nextTargetDay: 25,
        });
        return;
      }

      const diffMs = targetDate.getTime() - spainTime.getTime();

      if (diffMs <= 0) {
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          isAllUnlocked: false,
          nextTargetDay: targetDayNumber,
        });
      } else {
        const d = Math.floor(diffMs / (1000 * 60 * 60 * 24));
        const h = Math.floor((diffMs / (1000 * 60 * 60)) % 24);
        const m = Math.floor((diffMs / (1000 * 60)) % 60);
        const s = Math.floor((diffMs / 1000) % 60);

        setTimeLeft({
          days: d,
          hours: h,
          minutes: m,
          seconds: s,
          isAllUnlocked: false,
          nextTargetDay: targetDayNumber,
        });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  // Comprobar si hoy es un día de diciembre dentro del rango 1 a 25
  const isDecemberSeason = spainInfo.month === 11 && spainInfo.day >= 1 && spainInfo.day <= 25;
  const todayDayNumber = isDecemberSeason ? spainInfo.day : (spainInfo.month === 11 && spainInfo.day > 25 ? 25 : 1);
  const todayGift = gifts.find((g) => g.day === todayDayNumber);

  const isTodayUnlocked = unlockedDays.has(todayDayNumber);
  const isTodayOpened = openedDays.has(todayDayNumber);

  return (
    <div className="welcome-modal-overlay" onClick={onClose}>
      <div
        className="welcome-modal-card"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        {/* Botón cerrar */}
        <button className="welcome-close-btn" onClick={onClose} aria-label="Cerrar modal">
          ✕
        </button>

        {/* Encabezado festivo */}
        <div className="welcome-header">
          
          <span className="welcome-tag">CALENDARIO DE ADVIENTO</span>
          <h2 className="welcome-title">Hola Pau!</h2>
          <p className="welcome-subtitle">
            Si te metes todos los días de diciembre a partir de las 09:00 AM... ¡tendrás una sorpresa!
          </p>
        </div>

        {/* Sección: Cuenta atrás */}
        <div className="countdown-section">
          <div className="countdown-heading">
            {timeLeft.isAllUnlocked ? (
              <span>🎉 ¡Todos los regalos están desbloqueados!</span>
            ) : (
              <span>
                Próximo regalo {timeLeft.nextTargetDay ? `(Día ${timeLeft.nextTargetDay})` : ""} en:
              </span>
            )}
          </div>

          {!timeLeft.isAllUnlocked && (
            <div className="countdown-grid">
              {timeLeft.days > 0 && (
                <div className="countdown-block">
                  <span className="countdown-value">{String(timeLeft.days).padStart(2, "0")}</span>
                  <span className="countdown-label">Días</span>
                </div>
              )}
              <div className="countdown-block">
                <span className="countdown-value">{String(timeLeft.hours).padStart(2, "0")}</span>
                <span className="countdown-label">Horas</span>
              </div>
              <div className="countdown-divider">:</div>
              <div className="countdown-block">
                <span className="countdown-value">{String(timeLeft.minutes).padStart(2, "0")}</span>
                <span className="countdown-label">Min</span>
              </div>
              <div className="countdown-divider">:</div>
              <div className="countdown-block">
                <span className="countdown-value">{String(timeLeft.seconds).padStart(2, "0")}</span>
                <span className="countdown-label">Seg</span>
              </div>
            </div>
          )}
        </div>

        {/* Sección: Estado del regalo de hoy */}
        <div className="today-gift-section">
          <div className="today-section-header">
            <span className="calendar-icon"></span>
            <span>
              {isDecemberSeason
                ? `Regalo de hoy (Día ${todayDayNumber})`
                : `Primer regalo (Día 1)`}
            </span>
          </div>

          {isTodayUnlocked ? (
            isTodayOpened ? (
              /* Ya se ha abierto hoy */
              <div className="today-gift-card revealed">
                <div className="today-gift-badge">¡Regalo de hoy abierto!</div>
                <div className="today-gift-emoji">{todayGift?.emoji}</div>
                <h3 className="today-gift-title">{todayGift?.title}</h3>
                <p className="today-gift-desc">{todayGift?.description}</p>
              </div>
            ) : (
              /* Desbloqueado pero aún no se ha abierto */
              <div className="today-gift-card ready-to-open">
                <div className="pulse-gift-icon">🎁</div>
                <div className="ready-text-container">
                  <h3 className="ready-title">¡El regalo de hoy ya se puede abrir!</h3>
                  <p className="ready-desc">
                    Ya han llegado las 9:00 AM y tu sorpresa de hoy te está esperando.
                  </p>
                </div>
                <button
                  className="btn-open-today"
                  onClick={() => {
                    onClose();
                    onOpenGift(todayDayNumber);
                  }}
                >
                  Abrir mi regalo de hoy
                </button>
              </div>
            )
          ) : (
            /* Bloqueado todavía (antes de las 9:00 AM o antes de diciembre) */
            <div className="today-gift-card locked-today">
              <div className="locked-icon-badge">🔒</div>
              <div className="locked-text-container">
                <h3 className="locked-title">Todavía no se puede abrir</h3>
                <p className="locked-desc">
                  {isDecemberSeason
                    ? "Este regalo se abrirá a las 9:00 AM (hora española). ¡Falta muy poco!"
                    : "El calendario comenzará el 1 de diciembre a las 9:00 AM."}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Botón para explorar el calendario */}
        <div className="welcome-footer">
          <button className="btn-explore-calendar" onClick={onClose}>
            Explorar los regalos
          </button>
        </div>
      </div>
    </div>
  );
};

export default WelcomeModal;
