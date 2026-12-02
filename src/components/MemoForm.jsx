import { useContext, useState } from "react";
import { RecordContext } from "../context/RecordContext";
import { createPortal } from "react-dom";
import "../css/MemoForm.css";

export default function MemoForm({ item, setModal, text, setText }) {
  function memoInput(e) {
    setText(e.target.value);
  }

  const { record, setRecord } = useContext(RecordContext);
  const [confirmDelete, setConfirmDelete] = useState(false);
  return createPortal(
    <div className="memo-overlay" onClick={() => setModal(false)}>
      <div className="memo-modal" onClick={(e) => e.stopPropagation()}>
        <div className="memo-modal-header">
          <div>
            <span className="memo-subtitle">WORKOUT TRACKER</span>
            <h2>TRAINING MEMO</h2>
          </div>

          <button className="memo-close-button" onClick={() => setModal(false)}>
            ×
          </button>
        </div>

        <div className="memo-exercise-name">{item.name}</div>

        <div className="memo-input-area">
          <label>YOUR NOTES</label>

          <textarea
            placeholder="トレーニングの感想や気づきを記録..."
            rows={5}
            maxLength={500}
            value={text}
            onChange={memoInput}
          ></textarea>

          <div className="memo-character-count">{text.length} / 500</div>
        </div>

        <div className="memo-actions">
          <button
            className="memo-delete-button"
            onClick={() => setConfirmDelete(true)}
            disabled={!item.memo}
          >
            <span>⌫</span>
            DELETE
          </button>

          <div className="memo-actions-right">
            <button
              className="memo-cancel-button"
              onClick={() => setModal(false)}
            >
              CANCEL
            </button>

            <button
              className="memo-save-button"
              onClick={() => {
                setRecord(
                record.map((record) => {
                    if (record.id === item.id) {
                      return { ...record, memo: text };
                    }
                    return record;
                  }),
                );
                console.log(text);
                setModal(false);
              }}
              disabled={text.trim() === ""}
            >
              {item.memo === "" ? "ADD MEMO" : "SAVE MEMO"}
            </button>
          </div>
        </div>
      </div>
      {confirmDelete && (
        <div
          className="delete-confirm-overlay"
          onClick={() => setConfirmDelete(false)}
        >
          <div
            className="delete-confirm-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="delete-confirm-icon">!</span>

            <h3>DELETE MEMO?</h3>

            <p>このメモを削除しますか？</p>
            <p className="delete-confirm-description">
              削除したメモは元に戻せません。
            </p>

            <div className="delete-confirm-actions">
              <button
                className="delete-confirm-cancel"
                onClick={() => setConfirmDelete(false)}
              >
                CANCEL
              </button>

              <button
                className="delete-confirm-submit"
                onClick={() => {
                  setRecord(
                    record.map((record) => {
                      if (record.id === item.id) {
                        return { ...record, memo: "" };
                      }
                      return record;
                    }),
                  );

                  setText("");
                  setConfirmDelete(false);
                  setModal(false);
                }}
              >
                DELETE
              </button>
            </div>
          </div>
        </div>
      )}
    </div>,
    document.body,
  );
}
