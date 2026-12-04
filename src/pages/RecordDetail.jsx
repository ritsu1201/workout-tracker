import { useParams, useNavigate } from "react-router";
import { useContext, useState } from "react";
import { RecordContext } from "../context/RecordContext";
import "../css/RecordDetail.css";
import MemoForm from "../components/MemoForm";
import useBestRecord from "../hooks/useBestRecord";

export default function RecordDetail() {
  const { recordId } = useParams();
  const { record, setRecord } = useContext(RecordContext);
  const navigate = useNavigate();
  function nameInput(e) {
    return setName(e.target.value.replace(/[ 　]/g, ""));
  }
  function weightInput(e) {
    return setWeight(e.target.value.replace(/[ 　]/g, ""));
  }
  function repInput(e) {
    return setRep(e.target.value.replace(/[ 　]/g, ""));
  }
  const item = record.find((item) => item.id === recordId);

  // Hooksは先に全部呼び出す
  const [editMode, setEditMode] = useState(false);
  const [name, setName] = useState(item?.name ?? "");
  const [weight, setWeight] = useState(item?.weight ?? "");
  const [rep, setRep] = useState(item?.rep ?? "");
  const [modal, setModal] = useState(false);
  const [text, setText] = useState(item?.memo ?? "");

  const bestRecord = useBestRecord();

  const isBest = item
    ? bestRecord.some((record) => record.id === item.id)
    : false;

  // Hooksを呼び出した後に条件分岐
  if (!item) {
    return (
      <div className="detail-not-found">
        <h2>RECORD NOT FOUND</h2>
        <button onClick={() => navigate("/record")}>BACK TO RECORDS</button>
      </div>
    );
  }
  return (
    <main className="record-detail-page">
      <div className="record-detail-container">
        <button
          className="detail-back-button"
          onClick={() => navigate("/record")}
        >
          <span>←</span>
          BACK TO RECORDS
        </button>

        <div className="detail-heading">
          <span className="detail-subtitle">WORKOUT TRACKER</span>
          <h1>TRAINING DETAIL</h1>
          <p>トレーニングの記録詳細</p>
        </div>

        <section className="detail-main-card">
          {isBest && (
            <div className="detail-best-badge">
              <span>♛</span>
              PERSONAL BEST
            </div>
          )}
          <div className="detail-card-top">
            <span className="detail-label">EXERCISE</span>
            <span className="detail-date">{item.date}</span>
          </div>
          <h2 className="detail-exercise-name">
            {!editMode ? (
              item.name
            ) : (
              <input
                className="detail-edit-input detail-name-input"
                type="text"
                placeholder="種目名を入力"
                value={name}
                onChange={nameInput}
              />
            )}
          </h2>
          <div className="detail-stats">
            <div className="detail-stat">
              <span className="detail-stat-label">WEIGHT</span>
              <div>
                <strong>
                  {!editMode ? (
                    item.weight
                  ) : (
                    <input
                      className="detail-edit-input detail-number-input"
                      type="number"
                      placeholder="重量を入力"
                      value={weight}
                      onChange={weightInput}
                    />
                  )}
                </strong>
                <small>kg</small>
              </div>
            </div>

            <div className="detail-stat">
              <span className="detail-stat-label">REPS</span>
              <div>
                <strong>
                  {!editMode ? (
                    item.rep
                  ) : (
                    <input
                      className="detail-edit-input detail-number-input"
                      type="number"
                      placeholder="回数を入力"
                      value={rep}
                      onChange={repInput}
                    />
                  )}
                </strong>
                <small>REPS</small>
              </div>
            </div>
          </div>
          {editMode && (
            <div className="detail-edit-actions">
              <button
                className="detail-cancel-button"
                onClick={() => setEditMode(false)}
              >
                CANCEL
              </button>

              <button
                className="detail-save-button"
                onClick={() => {
                  setRecord(
                    record.map((record) => {
                      if (record.id === item.id) {
                        return { ...record, name, weight, rep };
                      }
                      return record;
                    }),
                  );
                  setEditMode(false);
                }}
                disabled={
                  name.trim() === "" ||
                  weight.trim() === "" ||
                  rep.trim() === ""
                }
              >
                SAVE CHANGES
              </button>
            </div>
          )}
          <div className="detail-time">
            <span>TRAINING TIME</span>
            <span>{item.time}</span>
          </div>
        </section>

        <section className="detail-memo-card">
          <div className="detail-memo-header">
            <span className="detail-label">TRAINING MEMO</span>
            <button
              className="detail-memo-icon"
              onClick={() => {
                setModal(true);
              }}
            >
              ✎
            </button>
          </div>

          <p className="detail-memo-text">
            {item.memo || "まだメモは登録されていません。"}
          </p>
        </section>
        {modal && (
          <MemoForm
            item={item}
            setModal={setModal}
            text={text}
            setText={setText}
          />
        )}
        <div className="detail-actions">
          <button
            className="detail-edit-button"
            onClick={() => {
              setEditMode(true);
            }}
          >
            EDIT RECORD
          </button>

          <button className="detail-delete-button">DELETE RECORD</button>
        </div>
      </div>
    </main>
  );
}
