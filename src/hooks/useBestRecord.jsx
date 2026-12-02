import useLoginUserRecord from "./useLoginUserRecord";

export default function useBestRecord() {
  const loginUserRecord = useLoginUserRecord();

  const recordName = loginUserRecord.map((item) => {
    return item.name;
  });
  const uniqueExerciseNames = new Set(recordName);

  const exerciseNames = [...uniqueExerciseNames];

  const bestRecordHistory = exerciseNames.flatMap((name) => {
    const exerciseRecords = loginUserRecord.filter((record) => {
      return record.name === name;
    });
    // 現在、配列の先頭に新しい記録が追加されていくので
    // 古い記録が先頭に来るように配列を逆にする
    // reverseは元の配列を変更するメソッドなので、スプレット構文で新しい配列に展開し変数に代入
    const oldRecord = [...exerciseRecords].reverse();

    const bestRecords = oldRecord.reduce(
      (sum, now) => {
        if (Number(now.weight) > sum.maxWeight) {
          sum.bestRecords.push(now);
          sum.maxWeight = Number(now.weight);
        }
        return sum;
      },
      { bestRecords: [], maxWeight: Number(oldRecord[0].weight) },
    );
    return bestRecords.bestRecords;
  });
  return bestRecordHistory;
}
