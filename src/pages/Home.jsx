import { UserContext } from "../context/UserContext";
import { useContext, useState } from "react";
import "../css/Home.css";
import { RecordContext } from "../context/RecordContext";
import HomeCard from "../components/HomeCard";
import { useNavigate } from "react-router";

export default function Home() {
  const { loginUser } = useContext(UserContext);
  const { record } = useContext(RecordContext);

  const loginUserRecord = record.filter((record) => {
    return record.userId === loginUser.userId;
  });

  return (
    <main className="home-page">
      <WorkoutSearch loginUser={loginUser} loginUserRecord={loginUserRecord} />
    </main>
  );
}

function WorkoutSearch({ loginUser, loginUserRecord }) {
  const [todayWorkout, setTodayWorkout] = useState("");
  const recentRecords = loginUserRecord.slice(0, 5);
  const navigate = useNavigate();

  // 今日の日付
  const today = new Date();
  const todayDate = `${today.getFullYear()}-${String(
    today.getMonth() + 1,
  ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  // ユーザーごと・日付ごとの保存キー
  const goalStorageKey = `todayWorkoutGoal_${loginUser.userId}_${todayDate}`;

  // 今日の目標
  const [todayGoal, setTodayGoal] = useState(() => {
    return localStorage.getItem(goalStorageKey) || "";
  });

  const [goalInput, setGoalInput] = useState(todayGoal);
  const [isEditingGoal, setIsEditingGoal] = useState(!todayGoal);

  // 目標保存
  function saveGoal() {
    const newGoal = goalInput.trim();

    if (newGoal === "") return;

    localStorage.setItem(goalStorageKey, newGoal);
    setTodayGoal(newGoal);
    setIsEditingGoal(false);
  }

  // 検索入力
  function todayWorkoutInput(e) {
    setTodayWorkout(e.target.value.replace(/[ 　]/g, ""));
  }

  // 検索結果
  const searchRecords =
    todayWorkout.trim() === ""
      ? recentRecords
      : loginUserRecord
          .filter((record) => {
            return record.name.includes(todayWorkout);
          })
          .slice(0, 5);

  return (
    <section className="home-workout">
      {/* 挨拶 */}
      <div className="home-greeting">
        <div className="home-greeting__content">
          <span className="home-greeting__subtitle">WELCOME BACK</span>

          <h2 className="home-greeting__title">
            こんにちは <span>{loginUser.userName}</span>さん!!
          </h2>

          <p className="home-greeting__description">
            今日もトレーニングを頑張りましょう！！
          </p>
        </div>

        <div className="home-greeting__decoration">
          <span>✦</span>
        </div>
      </div>

      {/* 今日の目標 */}
      <div className="home-goal">
        <div className="home-goal__header">
          <div>
            <span className="home-goal__subtitle">TODAY'S GOAL</span>

            <h2 className="home-goal__title">今日の目標</h2>
          </div>

          {!isEditingGoal && (
            <button
              className="home-goal__edit"
              onClick={() => {
                setGoalInput(todayGoal);
                setIsEditingGoal(true);
              }}
            >
              編集
            </button>
          )}
        </div>

        {isEditingGoal ? (
          <div className="home-goal__form">
            <input
              type="text"
              className="home-goal__input"
              placeholder="今日のトレーニング目標を入力..."
              value={goalInput}
              onChange={(e) => setGoalInput(e.target.value)}
              maxLength={60}
            />

            <button
              className="home-goal__save"
              onClick={saveGoal}
              disabled={goalInput.trim() === ""}
            >
              保存
            </button>
          </div>
        ) : (
          <div className="home-goal__display">
            <span className="home-goal__icon">🎯</span>
            <p>{todayGoal}</p>
          </div>
        )}
      </div>

      {/* トレーニング検索・記録一覧 */}
      <div className="home-activity-panel">
        {/* 検索エリア */}
        <div className="home-workout__header">
          <div>
            <span className="home-workout__subtitle">WORKOUT SEARCH</span>

            <h2 className="home-workout__title">今日のトレーニング</h2>

            <p className="home-workout__description">
              今日行う種目を入力して、過去の記録を確認しましょう。
            </p>
          </div>
        </div>

        <div className="home-search">
          <input
            className="home-search__input"
            type="text"
            placeholder="種目名を入力..."
            value={todayWorkout}
            onChange={todayWorkoutInput}
          />

          <button
            className="home-search__button"
            disabled={todayWorkout.trim() === ""}
            onClick={() => {
              setTodayWorkout(todayWorkout.trim());
            }}
          >
            検索
          </button>
        </div>

        {/* 記録がない場合 */}
        {loginUserRecord.length === 0 ? (
          <div className="home-empty">
            <span className="home-empty__icon">📋</span>

            <h3>まだトレーニング記録がありません</h3>

            <p>最初のトレーニング記録を追加してみましょう。</p>

            <button
              className="home-empty__button"
              onClick={() => navigate("/form")}
            >
              記録を追加する →
            </button>
          </div>
        ) : (
          <>
            {/* 記録一覧ヘッダー */}
            <div className="home-records__header">
              <div className="home-records__heading">
                <span className="home-records__accent"></span>

                <div className="home-records__heading-text">
                  <span className="home-records__subtitle">YOUR HISTORY</span>

                  <h3>
                    {todayWorkout.trim() === ""
                      ? "最近のトレーニング"
                      : "検索結果"}
                  </h3>
                </div>

                <span className="home-records__count">
                  {searchRecords.length}
                </span>
              </div>

              <button
                className="home-records__all"
                onClick={() => navigate("/record")}
              >
                すべて見る →
              </button>
            </div>

            {/* 検索結果 */}
            {searchRecords.length === 0 ? (
              <div className="home-empty home-empty--small">
                <p>該当するトレーニング記録がありません。</p>
              </div>
            ) : (
              <div className="home-records">
                {searchRecords.map((record) => {
                  return <HomeCard key={record.id} record={record} />;
                })}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
