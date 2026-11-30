import React, { useState, useEffect, useCallback } from "react";
import CalendarGrid from "./components/CalendarGrid";
import GiftModal from "./components/GiftModal";
import WelcomeModal from "./components/WelcomeModal";
import Snowfall from "./components/Snowfall";
import Header from "./components/Header";
import gifts from "./data/gifts";
import "./App.css";

function App() {
  const [selectedDay, setSelectedDay] = useState(null);
  const [showWelcomeModal, setShowWelcomeModal] = useState(true);
  const [unlockedDays, setUnlockedDays] = useState(new Set());
  const [nextDayToUnlock, setNextDayToUnlock] = useState(null);
  const [countdownToNext, setCountdownToNext] = useState("");
  const [openedDays, setOpenedDays] = useState(() => {
    // Limpiamos cualquier prueba previa almacenada en el navegador
    try {
      localStorage.removeItem("openedDays");
    } catch (e) {
      // Ignorar restricciones
    }
    return new Set();
  });

  const updateTimeAndUnlocks = useCallback(() => {
    const now = new Date();
    // Convertir a hora española (Europe/Madrid)
    const spainTime = new Date(
      now.toLocaleString("en-US", { timeZone: "Europe/Madrid" })
    );
    const currentDay = spainTime.getDate();
    const currentMonth = spainTime.getMonth(); // 0-indexed, noviembre = 10, diciembre = 11
    const currentHour = spainTime.getHours();
    const currentYear = spainTime.getFullYear();

    // 1. Calcular días desbloqueados en modo real (a partir de las 09:00 AM)
    const newUnlocked = new Set();
    for (let day = 1; day <= 25; day++) {
      if (currentMonth === 11) {
        if (currentDay > day || (currentDay === day && currentHour >= 9)) {
          newUnlocked.add(day);
        }
      } else if (currentMonth > 11 || currentYear > new Date().getFullYear()) {
        for (let d = 1; d <= 25; d++) newUnlocked.add(d);
        break;
      }
    }
    setUnlockedDays(newUnlocked);

    // 2. Determinar cuál es el PRÓXIMO día a desbloquear a las 9:00 AM
    let targetDay = null;
    let targetDate = null;

    if (currentMonth < 11) {
      targetDay = 1;
      targetDate = new Date(currentYear, 11, 1, 9, 0, 0);
    } else if (currentMonth === 11) {
      if (currentDay < 1) {
        targetDay = 1;
        targetDate = new Date(currentYear, 11, 1, 9, 0, 0);
      } else if (currentDay <= 25) {
        if (currentHour < 9) {
          targetDay = currentDay;
          targetDate = new Date(currentYear, 11, currentDay, 9, 0, 0);
        } else {
          if (currentDay < 25) {
            targetDay = currentDay + 1;
            targetDate = new Date(currentYear, 11, currentDay + 1, 9, 0, 0);
          } else {
            targetDay = null;
            targetDate = null;
          }
        }
      } else {
        targetDay = null;
        targetDate = null;
      }
    } else {
      targetDay = null;
      targetDate = null;
    }

    setNextDayToUnlock(targetDay);

    // 3. Formatear la cuenta atrás para el próximo día
    if (targetDate && targetDay) {
      const diff = targetDate.getTime() - spainTime.getTime();
      if (diff > 0) {
        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const m = Math.floor((diff / (1000 * 60)) % 60);
        const s = Math.floor((diff / 1000) % 60);

        if (d > 0) {
          setCountdownToNext(`${d}d ${String(h).padStart(2, "0")}h ${String(m).padStart(2, "0")}m`);
        } else {
          setCountdownToNext(
            `${String(h).padStart(2, "0")}h ${String(m).padStart(2, "0")}m ${String(s).padStart(2, "0")}s`
          );
        }
      } else {
        setCountdownToNext("¡Abriendo!");
      }
    } else {
      setCountdownToNext("");
    }
  }, []);

  useEffect(() => {
    updateTimeAndUnlocks();
    const interval = setInterval(updateTimeAndUnlocks, 1000);
    return () => clearInterval(interval);
  }, [updateTimeAndUnlocks]);

  useEffect(() => {
    localStorage.setItem("openedDays", JSON.stringify([...openedDays]));
  }, [openedDays]);

  const handleDayClick = (day) => {
    if (unlockedDays.has(day)) {
      setSelectedDay(day);
      setOpenedDays((prev) => new Set([...prev, day]));
    }
  };

  const handleCloseModal = () => {
    setSelectedDay(null);
  };

  const selectedGift = selectedDay
    ? gifts.find((g) => g.day === selectedDay)
    : null;

  return (
    <div className="app">
      <Snowfall />

      <div className="app-content">
        <Header onOpenCountdown={() => setShowWelcomeModal(true)} />

        <CalendarGrid
          gifts={gifts}
          unlockedDays={unlockedDays}
          openedDays={openedDays}
          nextDayToUnlock={nextDayToUnlock}
          countdown={countdownToNext}
          onDayClick={handleDayClick}
        />

        <footer className="footer">
        </footer>
      </div>

      {/* Modal de Bienvenida con Cuenta Atrás y Regalo de Hoy */}
      {showWelcomeModal && (
        <WelcomeModal
          gifts={gifts}
          unlockedDays={unlockedDays}
          openedDays={openedDays}
          onOpenGift={(day) => {
            handleDayClick(day);
          }}
          onClose={() => setShowWelcomeModal(false)}
        />
      )}

      {/* Modal en forma de CARTA saliendo del regalo con texto e imagen */}
      {selectedGift && (
        <GiftModal gift={selectedGift} onClose={handleCloseModal} />
      )}
    </div>
  );
}

export default App;
