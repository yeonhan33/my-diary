import "./ConfirmModal.css"; // 기존 스타일 재활용
import React from "react";

export default function ExistModal({ isOpen, onConfirm, onCancel }) {
  if (!isOpen) return null;

  return (
    <div className="confirm-overlay">
      <div className="confirm-box">
        <h3>작성된 일기가 있습니다!</h3>
        <div className="modal-buttons">
          <button onClick={onConfirm}>확인하기</button>
          <button onClick={onCancel}>닫기</button>
        </div>
      </div>
    </div>
  );
}
