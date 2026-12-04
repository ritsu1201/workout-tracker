import { useNavigate } from "react-router";
import "../css/RecordCard.css";

export default function RecordCard({ item, isBest }) {
  const navigate = useNavigate();
  //   文字列の日付をDateオブジェクトに変換
  const date = new Date(item.date);
  const week = ["日", "月", "火", "水", "木", "金", "土"];
  //   getDayは0~6を返すので、対応する曜日を設定
  const day = week[date.getDay()];

  return (
    <div className={`record-item ${isBest ? "record-item-best" : ""}`}>
      {/* 自己ベスト更新時のみ表示 */}
      {isBest && (
        <div className="record-best-badge">
          <span className="record-best-icon">♛</span>
          PERSONAL BEST
        </div>
      )}

      <div className="record-item-info">
        <span className="record-item-label">WORKOUT / EXERCISE</span>
        <h3 className="record-item-name">{item.name}</h3>

        <div className="record-item-stats">
          <span className="record-item-weight">
            {item.weight}
            <small>kg</small>
          </span>

          <span className="record-item-rep">
            <span className="record-item-divider">×</span> {item.rep}
            <small>回</small>
          </span>
        </div>
      </div>

      <div className="record-item-footer">
        <span className="record-item-date">
          {item.date} <span>({day})</span>
        </span>

        <button
          className="record-detail-button"
          onClick={() => {
            navigate(`/detail/${item.id}`);
          }}
        >
          詳細を見る <span>→</span>
        </button>
      </div>
    </div>
  );
}
