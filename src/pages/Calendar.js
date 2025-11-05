// src/pages/Calendar.js
import "./Calendar.css";
import { useState } from "react";
import {
  format, subMonths, addMonths, startOfMonth, endOfMonth,
  startOfWeek, endOfWeek, isSameMonth, isSameDay, addDays
} from "date-fns";
import Diarywrite from "../components/Diarywrite";
import ConfirmModal from "../components/ConfirmModal";
import ExistModal from "../components/ExistModal"; 
import { useNavigate } from "react-router-dom";

function Header({ currentMonth, onPrev, onNext }) {
  return (
    <div className="calendar-header">
      <div className="calendar-title">
        <span className="calendar-emoji">🌰</span>
        <span className="calendar-month">
          {format(currentMonth, "M")}월
        </span>
        <span className="calendar-year">
          {format(currentMonth, "yyyy")}
        </span>
      </div>
      <div className="calendar-nav">
        <button className="calendar-navbtn" onClick={onPrev}>◀</button>
        <button className="calendar-navbtn" onClick={onNext}>▶</button>
      </div>
    </div>
  );
}

function WeekDays() {
  const labels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  return (
    <div className="calendar-days calendar-row">
      {labels.map((d) => (
        <div className="calendar-col" key={d}>
          {d}
        </div>
      ))}
    </div>
  );
}

function Cells({ currentMonth, selectedDateLocal, onDateClick, diaries }) {
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const rows = [];
  let days = [];
  let day = startDate;

  while (day <= endDate) {
    for (let i = 0; i < 7; i++) {
      const cloneDay = new Date(day);
      const inThisMonth = isSameMonth(cloneDay, monthStart);
      const isSelected =
        selectedDateLocal && isSameDay(cloneDay, selectedDateLocal);

      const dateKey = format(cloneDay, "yyyy-MM-dd");

      days.push(
        <div
          className={`calendar-col calendar-cell ${
            inThisMonth ? "valid" : "disabled"
          } ${isSelected ? "selected" : ""}`}
          key={cloneDay.getTime()}
          onClick={() => onDateClick(cloneDay)}
        >
          <span className="calendar-text">
            {format(cloneDay, "d")}
            {diaries && diaries[dateKey] && (
              <span className="diary-icon">🌰</span>
            )}
          </span>
        </div>
      );
      day = addDays(day, 1);
    }
    rows.push(
      <div className="calendar-row" key={day}>
        {days}
      </div>
    );
    days = [];
  }

  return <div className="calendar-body">{rows}</div>;
}

export default function Calendar({
  onSave,
  onDateClick,
  mode = "write",
  diaries = {},
}) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDateLocal, setSelectedDateLocal] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [showExist, setShowExist] = useState(false); 
  const [isWriting, setIsWriting] = useState(false);
  const [tempDate, setTempDate] = useState(null);

  const navigate = useNavigate();

  const prevMonth = () => setCurrentMonth((d) => subMonths(d, 1));
  const nextMonth = () => setCurrentMonth((d) => addMonths(d, 1));

  const handleDateClick = (day) => {
    const dateKey = format(day, "yyyy-MM-dd");

    if (mode === "write") {
      if (diaries[dateKey]) {
        setSelectedDateLocal(day);
        setTempDate(day);
        setShowExist(true);
      } else {
        setSelectedDateLocal(day);
        setTempDate(day);
        setShowConfirm(true);
      }
    } else {
      if (onDateClick) onDateClick(day);
    }
  };

  const handleConfirm = () => {
    setIsWriting(true);
    setShowConfirm(false);
  };

  const handleCancel = () => {
    setShowConfirm(false);
    setTempDate(null);
  };

  const handleExistConfirm = () => {
    setShowExist(false);
    navigate(`/diary?date=${format(tempDate, "yyyy-MM-dd")}`);
  };

  const handleExistCancel = () => {
    setShowExist(false);
    setTempDate(null);
  };

  const handleClose = () => {
    setIsWriting(false);
    setSelectedDateLocal(null);
  };

  return (
    <div className={`calendar calendar-${mode}`}>
      <Header currentMonth={currentMonth} onPrev={prevMonth} onNext={nextMonth} />
      <WeekDays />
      <Cells
        currentMonth={currentMonth}
        selectedDateLocal={selectedDateLocal}
        onDateClick={handleDateClick}
        diaries={diaries}
      />

      {mode === "write" && isWriting && (
        <Diarywrite
          selectedDate={tempDate}
          onClose={handleClose}
          onSave={onSave}
        />
      )}

      {mode === "write" && (
        <>
          <ConfirmModal
            isOpen={showConfirm}
            onConfirm={handleConfirm}
            onCancel={handleCancel}
          />
          <ExistModal
            isOpen={showExist}
            onConfirm={handleExistConfirm}
            onCancel={handleExistCancel}
          />
        </>
      )}
    </div>
  );
}
