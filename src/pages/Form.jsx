import { useState, useRef, useContext } from "react";
import RecordForm from "../components/RecordForm";
import { UserContext } from "../context/UserContext";
import { RecordContext } from "../context/RecordContext";
import "../css/Form.css";
import useLoginUserRecord from "../hooks/useLoginUserRecord";

export default function Form() {
  const [name, setName] = useState("");
  const [weight, setWeight] = useState("");
  const [rep, setRep] = useState("");
  // 筋トレ記録はいろいろなページで使うので
  const { record, setRecord } = useContext(RecordContext);
  const [edit, setEdit] = useState(null);
  const inputFocus = useRef(null);
  const { loginUser } = useContext(UserContext);

  const today = new Date();
  const todayDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  // カスタムフックで作成した全記録からloginUserの記録だけを抽出した記録
  const loginUserRecord = useLoginUserRecord();

  const todayRecord = loginUserRecord.filter((record) => {
    return record.date === todayDate;
  });

  function nameInput(e) {
    return setName(e.target.value.replace(/[ 　]/g, ""));
  }

  function weightInput(e) {
    return setWeight(e.target.value.replace(/[ 　]/g, ""));
  }

  function repInput(e) {
    return setRep(e.target.value.replace(/[ 　]/g, ""));
  }
  function handleEdit(item) {
    setName(item.name);
    setWeight(item.weight);
    setRep(item.rep);
    setEdit(item.id);
  }

  function handleDelete(id) {
    const deleteRecord = record.filter((record) => {
      return record.id !== id;
    });
    console.log(deleteRecord);
    setRecord(deleteRecord);

    localStorage.setItem("workoutRecord", JSON.stringify(deleteRecord));
    if (edit === id) {
      setName("");
      setWeight("");
      setRep("");
      setEdit(null);
    }
  }
  return (
    <main className="form-page">
      <div className="form-container">
        <header className="form-header">
          <span className="form-subtitle">WORKOUT TRACKER</span>
          <h1>トレーニング記録</h1>
          <p>今日のトレーニングを記録しよう。</p>
        </header>

        <section className="form-card">
          <h2>NEW RECORD</h2>

          <div className="form-group">
            <label htmlFor="exercise-name">種目名</label>

            <input
              id="exercise-name"
              type="text"
              placeholder="例：ベンチプレス"
              value={name}
              ref={inputFocus}
              onChange={nameInput}
            />

            {name.trim() === "" && (
              <p className="form-error">種目名を入力してください</p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="exercise-weight">重量（kg）</label>

            <input
              id="exercise-weight"
              type="number"
              placeholder="例：60"
              value={weight}
              onChange={weightInput}
            />

            {weight.trim() === "" && (
              <p className="form-error">重量を入力してください</p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="exercise-weight"> 回数 </label>
            <input
              type="number"
              placeholder="例：10"
              value={rep}
              onChange={repInput}
            ></input>
            {rep.trim() === "" && (
              <p className="form-error">回数を入力してください</p>
            )}
          </div>

          <button
            className="form-submit"
            onClick={() => {
              // stateの更新を待たずにlocalStorageに保存したいので
              // 追加した後の新しい配列を変数に代入
              let newRecords;
              // 通常時は新しい記録が入った配列
              // 編集時は既存の記録の種目名と重量が更新されていてほしいので
              if (edit === null) {
                const now = new Date();
                const date = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
                const time = `${String(now.getHours()).padStart(2, "0")} : ${String(now.getMinutes()).padStart(2, "0")}`;
                newRecords =
                  // 記録追加後の新しい配列
                  [
                    {
                      id: crypto.randomUUID(),
                      userId: loginUser.userId,
                      date,
                      time,
                      name,
                      weight,
                      rep,
                    },
                    ...record,
                  ];
              } else {
                // 編集時の既存の記録が変更された配列
                newRecords = record.map((record) => {
                  if (record.id === edit) {
                    return {
                      ...record,
                      name,
                      weight,
                      rep,
                    };
                  }
                  return record;
                });
              }
              console.log(newRecords);
              setRecord(newRecords);
              setName("");
              setWeight("");
              setRep("");
              setEdit(null);
              localStorage.setItem("workoutRecord", JSON.stringify(newRecords));
            }}
            disabled={
              name.trim() === "" || weight.trim() === "" || rep.trim() === ""
            }
          >
            {edit === null ? "＋ 記録を追加" : "保存する"}
          </button>
        </section>

        <section className="record-section">
          <div className="record-section-header">
            <div>
              <span className="form-subtitle">YOUR WORKOUTS</span>
              <h2>トレーニング一覧</h2>
            </div>

            <span className="record-count">{todayRecord.length} RECORDS</span>
          </div>

          <Record
            loginUserRecord={loginUserRecord}
            handleEdit={handleEdit}
            handleDelete={handleDelete}
            inputFocus={inputFocus}
            edit={edit}
            name={name}
            weight={weight}
            todayRecord={todayRecord}
            todayDate={todayDate}
          />
        </section>
      </div>
    </main>
  );
}

function Record({
  loginUserRecord,
  handleEdit,
  handleDelete,
  inputFocus,
  edit,
  todayRecord,
  todayDate,
}) {
  return (
    <div className="record-list">
      {todayRecord.length === 0 ? (
        <div className="record-empty">
          <p>まだ記録がありません。</p>
          <span>最初のトレーニングを記録してみましょう！</span>
          <button
            type="button"
            className="record-empty-add"
            onClick={() => inputFocus.current.focus()}
          >
            ＋
          </button>
        </div>
      ) : (
        // 配列から一件ずつ取り出してRecordFormへ
        todayRecord.map((item) => {
          // 今日追加した記録の全記録の中でのIndexを取得
          const originalIndex = loginUserRecord.findIndex((record) => {
            return record.id === item.id;
          });
          // 取り出した一件の種目名とfindで検索してる直近の種目名が一致、
          // かつ編集対処ではない
          // かつ自分自身でもない
          // かつ自分の記録より古い記録
          const previousRecord = loginUserRecord.find((record, searchIndex) => {
            return (
              item.name === record.name &&
              record.id !== edit &&
              item.id !== record.id &&
              originalIndex < searchIndex
            );
          });
          const sameExerciseRecords = loginUserRecord.filter((record) => {
            return record.name === item.name;
          });
          let firstBestRecord = null;
          // 最初の記録はベストにしたのでいので
          if (sameExerciseRecords.length > 1) {
            const maxWeight = sameExerciseRecords.reduce((max, now) => {
              return Number(now.weight) > max ? Number(now.weight) : max;
            }, 0);
            firstBestRecord = sameExerciseRecords.findLast((record) => {
              return Number(record.weight) === maxWeight;
            });
          }
          const isBest = item.id === firstBestRecord?.id;
          return (
            <RecordForm
              key={item.id}
              item={item}
              handleEdit={handleEdit}
              handleDelete={handleDelete}
              inputFocus={inputFocus}
              previousRecord={previousRecord}
              loginUserRecord={loginUserRecord}
              isBest={isBest}
            />
          );
        })
      )}
    </div>
  );
}
