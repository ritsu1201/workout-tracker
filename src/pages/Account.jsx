import { useContext, useState } from "react";
import { UserContext } from "../context/UserContext";
import "../css/Account.css";

export default function Account() {
  const { loginUser, setLoginUser } = useContext(UserContext);
  const [profileEdit, setProfileEdit] = useState(false);
  const [passwordVerified, setpasswordVerified] = useState(false);
  const [userName, setUserName] = useState(loginUser.userName);
  const [password, setPassword] = useState("");
  const [confirmModal, setConfirmModal] = useState(false);
  function userNameInput(e) {
    setUserName(e.target.value.replace(/[ 　]/g, ""));
  }
  function passwordInput(e) {
    setPassword(e.target.value.replace(/[ 　]/g, ""));
  }
  return (
    <main className="account-page">
      <div className="account-container">
        <div className="account-heading">
          <span className="account-subtitle">WORKOUT TRACKER</span>
          <h1>MY ACCOUNT</h1>
          <p>アカウント情報</p>
        </div>

        <section className="account-profile-card">
          <div className="account-card-header">
            <div className="account-avatar">
              {loginUser.userName.charAt(0).toUpperCase()}
            </div>

            <div className="account-user-info">
              <span>YOUR PROFILE</span>
              <h2>{loginUser.userName}</h2>
            </div>
            <span
              className="account-info-edit"
              onClick={() => {
                setProfileEdit(true);
              }}
            >
              ⚙
            </span>
          </div>
          <div className="account-divider"></div>

          <div className="account-info-list">
            <div className="account-info-item">
              <span>USERNAME</span>
              <strong>
                {profileEdit ? (
                  <div>
                    <div>
                      <input
                        placeholder="username"
                        type="text"
                        value={userName}
                        onChange={userNameInput}
                      ></input>
                    </div>
                    <button
                      onClick={() => {
                        setProfileEdit(false);
                      }}
                    >
                      [ CANCEL ]
                    </button>
                    <button
                      onClick={() => {
                        setConfirmModal(true);
                      }}
                      disabled={userName.trim() === ""}
                    >
                      [ SAVE ]
                    </button>
                  </div>
                ) : (
                  loginUser.userName
                )}
              </strong>
            </div>

            <div className="account-info-item">
              <span>PASSWORD</span>
              {profileEdit ? (
                <div>
                  <strong>••••••••</strong>
                  <button>変更</button>
                </div>
              ) : (
                <strong>••••••••</strong>
              )}
            </div>

            <div className="account-info-item">
              <span>REGISTERED DATE</span>
              <strong>{loginUser.isRegisterDate}</strong>
            </div>
            {profileEdit && (
              <button
                onClick={() => {
                  setConfirmModal(true);
                }}
              >
                編集を終了
              </button>
            )}
          </div>
        </section>
        {confirmModal && (
          <div>
            <p>本当に変更内容を更新しますか？？</p>
            <button
              onClick={() => {
                setConfirmModal(false);
                setProfileEdit(false);
                setLoginUser({ ...loginUser, userName });
              }}
            >
              [ YES ]
            </button>
            <button
              onClick={() => {
                setConfirmModal(false);
              }}
            >
              [ NO ]
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
