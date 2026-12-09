import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import { RecordContext } from "../context/RecordContext";

export default function useLoginUserRecord() {
  const { loginUser } = useContext(UserContext);
  const { record } = useContext(RecordContext);

  const loginUserRecord = record.filter((item) => {
    return item.userId === loginUser.userId;
  });

  return loginUserRecord;
}
