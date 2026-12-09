import { useState } from "react";
import "../css/RecordForm.css";
import MemoForm from "./MemoForm";

export default function RecordForm({
  item,
  handleEdit,
  handleDelete,
  inputFocus,
  previousRecord,
  isBest,
}) {
  let message;
  let messageColor;

  if (!previousRecord) {
    message = "FIRST RECORD!";
    messageColor = "first-color";
  } else if (isBest) {
    message = "👑 THE BEST";
    messageColor = "best-color";
  } else if (Number(previousRecord.weight) < Number(item.weight)) {
    message = "GREAT!";
    messageColor = "great-color";
  } else if (Number(previousRecord.weight) === Number(item.weight)) {
    message = "KEEP GOING!";
    messageColor = "going-color";
  } else {
    message = "KEEP TRYING!";
    messageColor = "trying-color";
  }

  const [modal, setModal] = useState(false);
  const [text, setText] = useState("");

  return (
    <div className={`record-card ${isBest ? "best-card" : ""}`}>
      {/* 上段：ラベルとメッセージ */}
      <div className="record-card-header">
        <span className="record-card-label">EXERCISE</span>

        <span className={`record-message ${messageColor}`}>{message}</span>
      </div>
      {/* 中段：種目名と重量・回数 */}
      <div className="record-card-content">
        <h3>{item.name}</h3>

        <div className="record-card-weight-value">
          <span>{item.weight}</span>
          <small>kg</small>
          <span className="record-card-rep">
            × <strong>{item.rep}</strong>
            <small>回</small>
          </span>
        </div>
      </div>
      {/* 下段：操作ボタン */}
      <div className="record-card-actions">
        <button
          className="record-edit-button"
          onClick={() => {
            handleEdit(item);
            inputFocus.current.focus();
          }}
        >
          EDIT
        </button>

        <button
          className="record-delete-button"
          onClick={() => handleDelete(item.id)}
        >
          DELETE
        </button>
        <button
          className={`record-memo-button ${item.memo ? "has-memo" : ""}`}
          onClick={() => {
            setText(item.memo || "");
            setModal(true);
          }}
        >
          <span className="memo-icon">✎</span>
          {item.memo === "" ? "メモを追加" : "メモを編集"}
          <span className="memo-arrow">→</span>
        </button>
      </div>
      {modal && (
        <MemoForm
          item={item}
          setModal={setModal}
          text={text}
          setText={setText}
        />
      )}
    </div>
  );
}
