import { useParams } from "react-router";
import { useContext } from "react";
import { RecordContext } from "../context/RecordContext";
export default function RecordDetail() {
  const { recordId } = useParams();
  const { record } = useContext(RecordContext);
  return (
    <>
      <p>詳細</p>
      {record
        .filter((item) => {
          return item.id === recordId;
        })
        .map((item) => {
          return (
            <div key={item.id}>
              {item.name}/{item.weight}
            </div>
          );
        })}
    </>
  );
}
