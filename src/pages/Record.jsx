import { useState } from "react";
import { useNavigate } from "react-router";
import RecordCard from "../components/RecordCard";
import "../css/Record.css";
import useLoginUserRecord from "../hooks/useLoginUserRecord";

export default function Record() {
  const [searchRecord, setSearchRecord] = useState("");

  const loginUserRecord = useLoginUserRecord();

  function searchInput(e) {
    return setSearchRecord(e.target.value.replace(/[ 　]/g, ""));
  }

  const navigate = useNavigate();

  let filteredRecords;

  if (searchRecord.trim() === "") {
    filteredRecords = loginUserRecord;
  } else {
    filteredRecords = loginUserRecord.filter((item) => {
      return item.name.includes(searchRecord);
    });
  }

  const maxRecord = filteredRecords.reduce((max, now) => {
    return Number(now.weight) > max ? Number(now.weight) : max;
  }, 0);

  const maxDate = filteredRecords.findLast((item) => {
    return Number(item.weight) === maxRecord;
  });

  return (
    <main className="record-page">
      <div className="record-container">
        <header className="record-page-header">
          <div>
            <span className="record-page-subtitle">WORKOUT TRACKER</span>
            <h1>記録一覧</h1>
            <p>これまでのトレーニングを振り返ろう。</p>
          </div>

          <button
            className="record-add-button"
            onClick={() => {
              navigate("/form");
            }}
          >
            ＋ 新しい記録を追加
          </button>
        </header>

        <section className="record-history">
          <div className="record-history-header">
            <div>
              <span className="record-section-label">TRAINING LOG</span>
              <h2>YOUR WORKOUTS</h2>
            </div>

            <span className="record-count">
              <strong>{loginUserRecord.length}</strong> RECORDS
            </span>
          </div>
          <div className="record-search-area">
            <p className="record-search-description">
              種目名からトレーニング記録を検索できます。
            </p>

            <div className="record-search-box">
              <span className="record-search-icon">⌕</span>
              <input
                className="record-search-input"
                type="text"
                placeholder="種目名を入力..."
                value={searchRecord}
                onChange={searchInput}
              />
              {searchRecord !== "" && (
                <button
                  className="record-search-clear"
                  onClick={() => setSearchRecord("")}
                >
                  ×
                </button>
              )}
            </div>
          </div>
          {filteredRecords.length > 0 && searchRecord.trim() !== "" && (
            <div className="record-max-card">
              <div className="record-max-label">PERSONAL BEST</div>

              <div className="record-max-content">
                <div className="record-max-weight">
                  <span className="record-max-number">{maxRecord}</span>
                  <span className="record-max-unit">kg</span>
                </div>

                <div className="record-max-date">
                  <span className="record-max-date-label">ACHIEVED DATE</span>
                  <span className="record-max-date-value">{maxDate.date}</span>
                </div>
              </div>
            </div>
          )}
          <div className="record-history-list">
            {filteredRecords.map((item) => {
              return <RecordCard key={item.id} item={item} />;
            })}

            {loginUserRecord.length > 0 && filteredRecords.length === 0 && (
              <div className="record-empty">
                <span className="record-empty-icon">⌕</span>
                <h3>該当する記録が見つかりません</h3>
                <p>別の種目名で検索してみてください。</p>
              </div>
            )}

            {loginUserRecord.length === 0 && (
              <div className="record-empty">
                <span className="record-empty-label">NO WORKOUT DATA</span>
                <h3>トレーニング記録がありません</h3>
                <p>最初のトレーニングを記録してみましょう。</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
