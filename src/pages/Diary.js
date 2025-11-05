// src/pages/Diary.js
import "./Diary.css";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Calendar from "./Calendar";
import { format, parseISO } from "date-fns";
import Diarywrite from "../components/Diarywrite";
import { useLocation } from "react-router-dom";

export default function Diary({ diaries, onDeleteDiary, onUpdateDiary }) {
  const [selectedDate, setSelectedDate] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const location = useLocation();

  // 📌 URL 파라미터로 선택된 날짜 반영
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const dateParam = params.get("date");
    if (dateParam) {
      setSelectedDate(parseISO(dateParam));
    }
  }, [location]);

  const handleDateClick = (date) => {
    setSelectedDate(date);
    setIsEditing(false); // 날짜 변경 시 수정모드 종료
  };

  const dateKey = selectedDate ? format(selectedDate, "yyyy-MM-dd") : null;

  // 감정 label → emoji 매핑
  const emotionMap = {
    "기쁨": "😀",
    "슬픔": "😢",
    "분노": "😡",
    "쏘쏘": "😴",
    "사랑": "😍"
  };

  const leftVariants = {
    initial: { scale: 1 },
    animate: { scale: 0.9, transition: { duration: 0.5, ease: "easeInOut" } },
    exit: { scale: 1, transition: { duration: 0.45 } },
  };

  const rightVariants = {
    initial: { x: "100%", opacity: 0 },
    animate: {
      x: "0%",
      opacity: 1,
      transition: { duration: 0.5, ease: "easeInOut" },
    },
    exit: { x: "100%", opacity: 0, transition: { duration: 0.45 } },
  };

  return (
    <div className="diary-transition">
      {/* 왼쪽 달력 */}
      <motion.div
        className="calendar-left"
        variants={leftVariants}
        initial="initial"
        animate="animate"
        exit="exit"
      >
        <Calendar mode="view" onDateClick={handleDateClick} diaries={diaries} />
      </motion.div>

      {/* 오른쪽 일기 확인 */}
      <motion.div
        className="diary-right"
        variants={rightVariants}
        initial="initial"
        animate="animate"
        exit="exit"
      >
        {dateKey && diaries && diaries[dateKey] ? (
          isEditing ? (
            <Diarywrite
              selectedDate={selectedDate}
              initialData={diaries[dateKey]}
              onSave={(dateKey, newData) => {
                onUpdateDiary(dateKey, newData);
                setIsEditing(false);
              }}
              onClose={() => setIsEditing(false)}
            />
          ) : (
            <div className="diary-card">
              <div className="diary-card-header">
                <span className="diary-date">
                  {format(selectedDate, "yyyy. M. d")}
                </span>
                <span className="diary-emotion">
                  {emotionMap[diaries[dateKey].emotion] || diaries[dateKey].emotion}
                </span>
              </div>
              <h2 className="diary-title">{diaries[dateKey].title}</h2>
              <div className="diary-content">
                <p>{diaries[dateKey].text}</p>
              </div>
              <div className="diary-actions">
                <button onClick={() => setIsEditing(true)}>수정</button>
                <button onClick={() => onDeleteDiary(dateKey)}>삭제</button>
              </div>
            </div>
          )
        ) : (
          <div className="diary-empty squirrel-bubble-container">
            <img src="/images/squirrel.png" alt="squirrel" className="squirrel-img" />
            <div className="squirrel-bubble">
              {dateKey ? (
                <>
                작성된 일기가 없습니다. <br /> 일기를 작성해주세요! 🌰 
                </>
              ) : (
                <>                
                왼쪽 달력에서 도토리를 찾아 날짜를 선택하면<br />
                저장된 일기를 확인할 수 있습니다! 🌰
                </>
              )}
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
