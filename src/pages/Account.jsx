import { useContext, useState } from "react";
import { UserContext } from "../context/UserContext";
import PasswordForm from "../components/PasswordForm";
import "../css/Account.css";
import { Eye, EyeOff } from "lucide-react";

export default function Account() {
  const { loginUser, setLoginUser } = useContext(UserContext);

  const [profileEdit, setProfileEdit] = useState(false);
  const [showRegisteredPassword, setShowRegisteredPassword] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);

  const [userName, setUserName] = useState(loginUser.userName);
  const [password, setPassword] = useState("");

  const [editPassword, setEditPassword] = useState(false);
  const [confirmModal, setConfirmModal] = useState(false);
  const [notPasswordModal, setNotPasswordModal] = useState(false);
  const [newPasswordModal, setNewPasswordModal] = useState(false);

  function userNameInput(e) {
    setUserName(e.target.value.replace(/[ 　]/g, ""));
  }

  function passwordInput(e) {
    setPassword(e.target.value.replace(/[ 　]/g, ""));
  }

  function cancelEdit() {
    setProfileEdit(false);
    setUserName(loginUser.userName);
    setConfirmModal(false);
    setEditPassword(false);
    setNotPasswordModal(false);
    setNewPasswordModal(false);
    setPassword("");
    setShowCurrentPassword(false);
  }

  return (
    <main className="account-page">
      <div className="account-container">
        {/* 見出し */}
        <div className="account-heading">
          <span className="account-subtitle">WORKOUT TRACKER</span>
          <h1>MY ACCOUNT</h1>
          <p>アカウント情報</p>
        </div>

        {/* プロフィールカード */}
        <section className="account-profile-card">
          <div className="account-card-header">
            <div className="account-avatar">
              {loginUser.userName.charAt(0).toUpperCase()}
            </div>

            <div className="account-user-info">
              <span>YOUR PROFILE</span>
              <h2>{loginUser.userName}</h2>
            </div>

            <button
              className="account-info-edit"
              onClick={() => {
                setProfileEdit(true);
                setShowRegisteredPassword(false);
              }}
            >
              ⚙
            </button>
          </div>

          <div className="account-divider"></div>

          {/* アカウント情報 */}
          <div className="account-info-list">
            {/* ユーザー名 */}
            <div className="account-info-item">
              <span className="account-info-label">USERNAME</span>

              {profileEdit ? (
                <div className="account-edit-content">
                  <input
                    className="account-input"
                    placeholder="username"
                    type="text"
                    value={userName}
                    onChange={userNameInput}
                  />

                  <div className="account-edit-actions">
                    <button
                      className="account-button account-button-cancel"
                      onClick={cancelEdit}
                    >
                      CANCEL
                    </button>

                    <button
                      className="account-button account-button-primary"
                      onClick={() => {
                        setConfirmModal(true);
                      }}
                      disabled={userName.trim() === ""}
                    >
                      SAVE
                    </button>
                  </div>
                </div>
              ) : (
                <strong>{loginUser.userName}</strong>
              )}
            </div>

            {/* パスワード */}
            <div className="account-info-item">
              <span className="account-info-label">PASSWORD</span>

              {profileEdit ? (
                <div className="account-password-edit">
                  <strong>••••••••</strong>

                  <button
                    className="account-button account-button-secondary"
                    onClick={() => {
                      setEditPassword(true);
                      setPassword("");
                    }}
                    disabled={newPasswordModal}
                  >
                    変更
                  </button>
                </div>
              ) : (
                <div className="account-password-display">
                  <strong>
                    {showRegisteredPassword ? loginUser.password : "••••••••"}
                  </strong>

                  <button
                    className="account-password-toggle"
                    onClick={() => {
                      setShowRegisteredPassword(!showRegisteredPassword);
                    }}
                  >
                    {showRegisteredPassword ? <EyeOff /> : <Eye />}
                  </button>
                </div>
              )}
            </div>

            {/* 登録日 */}
            <div className="account-info-item">
              <span className="account-info-label">REGISTERED DATE</span>
              <strong>{loginUser.isRegisterDate}</strong>
            </div>

            {/* 編集終了 */}
            {profileEdit && (
              <button
                className="account-button account-button-finish"
                onClick={() => {
                  setConfirmModal(true);
                }}
              >
                編集を終了
              </button>
            )}
          </div>
        </section>

        {/* プロフィール変更確認モーダル */}
        {confirmModal && (
          <div className="account-modal-overlay">
            <div className="account-modal">
              <span className="account-modal-icon">?</span>

              <h3>CONFIRM CHANGES</h3>
              <p>変更内容を保存しますか？</p>

              <div className="account-modal-actions">
                <button
                  className="account-button account-button-cancel"
                  onClick={() => {
                    setConfirmModal(false);
                  }}
                >
                  戻る
                </button>

                <button
                  className="account-button account-button-primary"
                  onClick={() => {
                    setConfirmModal(false);
                    setProfileEdit(false);
                    setEditPassword(false);
                    setLoginUser({ ...loginUser, userName });
                  }}
                  disabled={userName.trim() === ""}
                >
                  保存する
                </button>

                <button
                  className="account-button account-button-danger"
                  onClick={cancelEdit}
                >
                  破棄する
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 新しいパスワード設定 */}
        {newPasswordModal && (
          <PasswordForm
            onClose={() => {
              setNewPasswordModal(false);
              setProfileEdit(false);
              setPassword("");
            }}
          />
        )}

        {/* 現在のパスワード確認 */}
        {editPassword && (
          <div className="account-modal-overlay">
            <div className="account-modal">
              <button
                className="account-modal-close"
                onClick={() => {
                  setEditPassword(false);
                  setPassword("");
                  setNotPasswordModal(false);
                  setShowCurrentPassword(false);
                }}
              >
                ×
              </button>

              <span className="account-modal-icon">🔒</span>

              <h3>VERIFY PASSWORD</h3>
              <p>現在のパスワードを入力してください</p>

              <div className="account-password-input">
                <input
                  type={showCurrentPassword ? "text" : "password"}
                  placeholder="Current Password"
                  value={password}
                  onChange={(e) => {
                    passwordInput(e);
                    setNotPasswordModal(false);
                  }}
                />

                <button
                  className="account-password-toggle"
                  onClick={() => {
                    setShowCurrentPassword(!showCurrentPassword);
                  }}
                >
                  {showCurrentPassword ? <EyeOff /> : <Eye />}
                </button>
              </div>

              {notPasswordModal && (
                <p className="account-error-message">
                  パスワードが間違っています
                </p>
              )}

              <button
                className="account-button account-button-primary account-verify-button"
                onClick={() => {
                  if (password === loginUser.password) {
                    setNewPasswordModal(true);
                    setEditPassword(false);
                    setNotPasswordModal(false);
                    setShowCurrentPassword(false);
                  } else {
                    setNotPasswordModal(true);
                  }
                }}
                disabled={password.trim() === ""}
              >
                CONTINUE →
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
