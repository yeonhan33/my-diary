// src/App.js
import './App.css';
import { BrowserRouter, Routes, Route, NavLink, useLocation } from "react-router-dom";
import Calendar from "./pages/Calendar";
import Diary from "./pages/Diary";
import Stats from "./pages/Stats";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

function AppContent() {
  const [diaries, setDiaries] = useState({});
  const location = useLocation();

  // 일기 저장
  const handleSaveDiary = (dateKey, diaryData) => {
    setDiaries((prev) => ({ ...prev, [dateKey]: diaryData }));
  };

  // 일기 삭제
  const handleDeleteDiary = (dateKey) => {
    setDiaries((prev) => {
      const copy = { ...prev };
      delete copy[dateKey];
      return copy;
    });
  };

  // 일기 수정 (덮어쓰기)
  const handleUpdateDiary = (dateKey, newData) => {
    setDiaries((prev) => ({ ...prev, [dateKey]: newData }));
  };

  return (
    <>
      <nav className="navbar">
        <h2 className="logo">NuttyDiary 🌰</h2>
        <div className="nav-links">
          <NavLink to="/" end className={({ isActive }) => (isActive ? "active-link" : "")}>
            Calendar
          </NavLink>
          <NavLink to="/diary" className={({ isActive }) => (isActive ? "active-link" : "")}>
            Diary
          </NavLink>
          <NavLink to="/stats" className={({ isActive }) => (isActive ? "active-link" : "")}>
            Stats
          </NavLink>
        </div>
      </nav>

      <div className="main">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            {/* Calendar 페이지 */}
            <Route
              path="/"
              element={
                <motion.div
                  className="page"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
                    <Calendar mode="write" onSave={handleSaveDiary} diaries={diaries} />
                  </div>
                </motion.div>
              }
            />

            {/* Diary 페이지 */}
            <Route
              path="/diary"
              element={
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  style={{ width: "100%" }}
                >
                  <Diary
                    diaries={diaries}
                    onDeleteDiary={handleDeleteDiary}
                    onUpdateDiary={handleUpdateDiary}
                  />
                </motion.div>
              }
            />

            {/* Stats 페이지 */}
            <Route
              path="/stats"
              element={
                <motion.div
                  className="page"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                <Stats diaries={diaries} />
                </motion.div>
              }
            />
          </Routes>
        </AnimatePresence>
      </div>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
