import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";

const emotionData = [
  { name: "기쁨", emoji: "😀", color: "#ffe65aff" },
  { name: "슬픔", emoji: "😢", color: "#55aaffff" },
  { name: "분노", emoji: "😡", color: "#ff8559ff" },
  { name: "쏘쏘", emoji: "😴", color: "#A9A9A9" },
  { name: "사랑", emoji: "😍", color: "#5be95bff" },
];

const adviceMessages = {
  "기쁨": "이번 달은 기쁜 일이 많았어요! 계속 즐거움을 유지해봐요.",
  "슬픔": "이번 달은 슬픈 일이 많았지만, 내 감정을 잘 다스리며 더 나은 내일을 기대해봐요!",
  "분노": "이번 달 화가 난 일이 많았지만, 차분히 마음을 다스리며 긍정적인 방향으로 풀어보아요.",
  "쏘쏘": "이번 달은 그저 평범한 날들이 많았네요. 우리 작은 행복도 놓치지 말아요!",
  "사랑": "이번 달엔 사랑의 감정들을 많이 느낀 달이네요! 다가올 미래도 사랑 가득했으면 좋겠어요!"
};

export default function StatsWithMonth({ diaries }) {
  const now = new Date();
  const currentYear = now.getFullYear();
  const months = Array.from({ length: 12 }, (_, i) => {
    const month = i + 1;
    return `${currentYear}-${month.toString().padStart(2, "0")}`;
  });

  const [selectedMonth, setSelectedMonth] = useState(months[now.getMonth()]);

  const { stats, maxEmotion } = useMemo(() => {
    const counts = { "기쁨": 0, "슬픔": 0, "분노": 0, "쏘쏘": 0, "사랑": 0 };
    if (diaries) {
      Object.entries(diaries).forEach(([date, data]) => {
        const diaryMonth = date.slice(0, 7);
        if (diaryMonth === selectedMonth && data.emotion) {
          counts[data.emotion] += 1;
        }
      });
    }
    const max = Object.keys(counts).reduce((a, b) =>
      counts[a] >= counts[b] ? a : b
    );
    return { stats: counts, maxEmotion: max };
  }, [diaries, selectedMonth]);

  const maxCount = Math.max(...Object.values(stats), 1);
  const monthNumber = parseInt(selectedMonth.split("-")[1], 10);

  return (
    <div
      style={{
        padding: "30px",
        maxWidth: "700px",
        margin: "0 auto",
        backgroundColor: "#fcf6ec",
        color: "#6b6d6d",
        fontWeight: 300,
        fontFamily: "sans-serif",
        borderRadius: "12px",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "25px", fontSize: "22px" }}>월별 감정 통계</h2>

      {/* 월 선택 드롭다운 오른쪽 정렬 */}
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "25px" }}>
        <select
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
          style={{
            fontSize: "18px",
            padding: "6px 12px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            backgroundColor: "#fff",
            color: "#6b6d6d",
          }}
        >
          {months.map(m => (
            <option key={m} value={m}>{m}</option>
          ))}
        </select>
      </div>

      {/* 감정 막대그래프 */}
      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        {emotionData.map(em => {
          const value = stats[em.name];
          const widthPercent = (value / maxCount) * 100;
          return (
            <div key={em.name} style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              {/* 이모지만 표시 */}
              <span style={{ width: "50px", textAlign: "center", fontSize: "24px" }}>{em.emoji}</span>

              <div style={{ flex: 1, height: "20px", backgroundColor: "#eee", borderRadius: "15px" }}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${widthPercent}%` }}
                  transition={{ duration: 1 }}
                  style={{
                    height: "100%",
                    borderRadius: "15px",
                    backgroundColor: em.color
                  }}
                />
              </div>

              {/* 수치 */}
              <span style={{ width: "35px", textAlign: "right", fontSize: "16px" }}>{value}</span>
            </div>
          );
        })}
      </div>

      {/* 가장 많은 감정 */}
      <div style={{ marginTop: "30px", textAlign: "center", fontSize: "16px", lineHeight: "1.5" }}>
        <strong>{monthNumber}월의 가장 많은 감정: {maxEmotion}</strong>
        <p>{adviceMessages[maxEmotion]}</p>
      </div>
    </div>
  );
}
