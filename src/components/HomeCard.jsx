import { useNavigate } from "react-router";
import "../css/HomeCard.css";

export default function HomeCard({ record }) {
  const navigate = useNavigate();

  return (
    <article className="home-card">
      <div className="home-card__main">
        <h3 className="home-card__name">{record.name}</h3>

        <div className="home-card__record">
          <span className="home-card__weight">
            {record.weight}
            <small>kg</small>
          </span>

          <span className="home-card__separator">×</span>

          <span className="home-card__rep">
            {record.rep}
            <small>回</small>
          </span>
        </div>
      </div>

      <button
        className="home-card__arrow"
        onClick={() => navigate(`/detail/${record.id}`)}
        aria-label="記録の詳細を見る"
      >
        →
      </button>
    </article>
  );
}
