import React from "react";
import DayCard from "./DayCard";
import "./CalendarGrid.css";

const CalendarGrid = ({
  gifts,
  unlockedDays,
  openedDays,
  nextDayToUnlock,
  countdown,
  onDayClick,
}) => {
  const regularDays = gifts.filter((g) => g.day !== 25);
  const day25 = gifts.find((g) => g.day === 25);

  return (
    <div className="calendar-container">
      <div className="calendar-grid">
        {regularDays.map((gift) => (
          <DayCard
            key={gift.day}
            gift={gift}
            isUnlocked={unlockedDays.has(gift.day)}
            isOpened={unlockedDays.has(gift.day) && openedDays.has(gift.day)}
            isNextToUnlock={nextDayToUnlock === gift.day}
            countdown={nextDayToUnlock === gift.day ? countdown : ""}
            onClick={() => onDayClick(gift.day)}
          />
        ))}
      </div>
      {day25 && (
        <div className="day-25-container">
          <div className="day-25-star">★</div>
          <DayCard
            gift={day25}
            isUnlocked={unlockedDays.has(25)}
            isOpened={unlockedDays.has(25) && openedDays.has(25)}
            isNextToUnlock={nextDayToUnlock === 25}
            countdown={nextDayToUnlock === 25 ? countdown : ""}
            onClick={() => onDayClick(25)}
            isSpecial
          />
        </div>
      )}
    </div>
  );
};

export default CalendarGrid;
