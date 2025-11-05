// src/components/Diarywrite.js 
import "./Diarywrite.css";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { format } from "date-fns";

export default function Diarywrite({ selectedDate, onClose, onSave, initialData }) {
  const [title, setTitle] = useState("");
  const [diaryText, setDiaryText] = useState("");
  const [emotion, setEmotion] = useState(null);
  const [showDiary, setShowDiary] = useState(false);

  useEffect(() => {
    if (selectedDate) {
      if (initialData) {
        setTitle(initialData.title || "");
        setDiaryText(initialData.text || "");
        setEmotion(initialData.emotion || null);
      } else {
        setTitle("");
        setDiaryText("");
        setEmotion(null);
      }
      setShowDiary(true);
    }
  }, [selectedDate, initialData]);

  const handleSaveDiary = () => {
    const dateKey = format(selectedDate, "yyyy-MM-dd");
    const diaryData = { title, text: diaryText, emotion };
    if (onSave) onSave(dateKey, diaryData);
    setShowDiary(false);
    if (onClose) onClose();
  };

  if (!selectedDate) return null;

  // Stats.js와 동일한 emotion key 사용
  const emotions = [
    { label: "기쁨", emoji: "😀" },
    { label: "슬픔", emoji: "😢" },
    { label: "분노", emoji: "😡" },
    { label: "쏘쏘", emoji: "😴" },
    { label: "사랑", emoji: "😍" },
  ];

  return (
    <AnimatePresence>
      {showDiary && (
        <div className="diary-overlay">
          <motion.div
            className="diary-slide"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", stiffness: 120, damping: 20 }}
          >
            <h2>{format(selectedDate, "yyyy. M. d")}</h2>

            <div className="diary-body">
              <input
                type="text"
                className="diary-title"
                placeholder="제목을 입력하세요"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />

              <textarea
                className="diary-content"
                placeholder="오늘의 일기를 작성하세요!🌰"
                value={diaryText}
                onChange={(e) => setDiaryText(e.target.value)}
              />

              <div className="diary-emotions">
                <h4>오늘의 감정을 기록해주세요!</h4>
                <div className="emotion-list">
                  {emotions.map((emo) => (
                    <button
                      key={emo.label}
                      type="button"
                      className={`emotion-btn ${emotion === emo.label ? "selected" : ""}`}
                      onClick={() => setEmotion(emo.label)}
                    >
                      {emo.emoji}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="diary-actions">
              <button className="save-btn" onClick={handleSaveDiary}>
                {initialData ? "수정 완료" : "저장"}
              </button>
              <button
                className="cancel-btn"
                onClick={() => {
                  setShowDiary(false);
                  if (onClose) onClose();
                }}
              >
                닫기
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
