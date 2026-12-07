import { useContext, useState } from "react";
import { UserContext } from "../context/UserContext";
import "../css/PasswordForm.css";
import { Eye, EyeOff } from "lucide-react";

export default function PasswordForm({ onClose, userName }) {
  const { loginUser, setLoginUser, users, setUsers } = useContext(UserContext);

  const [newPassword, setNewPassword] = useState("");
  const [secondNewPassword, setSecondNewPassword] = useState("");

  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showSecondPassword, setShowSecondPassword] = useState(false);

  const [passwordMismatch, setPasswordMismatch] = useState(false);
  const [passwordConfirm, setPasswordConfirm] = useState(false);

  const [userNotFound, setUserNotFound] = useState(false);

  function newPasswordInput(e) {
    setNewPassword(e.target.value.replace(/[ 　]/g, ""));
  }

  function secondNewPasswordInput(e) {
    setSecondNewPassword(e.target.value.replace(/[ 　]/g, ""));
  }

  function cancelPasswordChange() {
    onClose();
    setNewPassword("");
    setSecondNewPassword("");
    setPasswordConfirm(false);
    setPasswordMismatch(false);
  }

  return (
    <div className="password-modal-overlay">
      <div className="password-form">
        {passwordConfirm ? (
          /* 最終確認画面 */
          <div className="password-confirm">
            <span className="password-modal-icon">🔐</span>

            <span className="password-subtitle">FINAL CONFIRMATION</span>

            <h2>CHANGE PASSWORD</h2>

            <p>このパスワードに変更しますか？</p>
            {userNotFound && (
              <p className="password-error">
                ユーザー名が見つかりませんでした。
              </p>
            )}
            <div className="password-confirm-value">
              <span>NEW PASSWORD</span>
              <strong>{"•".repeat(newPassword.length)}</strong>
            </div>

            <div className="password-confirm-actions">
              <button
                className="password-button password-button-cancel"
                onClick={() => {
                  setPasswordConfirm(false);
                }}
              >
                戻る
              </button>

              <button
                className="password-button password-button-primary"
                onClick={() => {
                  if (loginUser !== null) {
                    const updateUser = { ...loginUser, password: newPassword };
                    setLoginUser(updateUser);
                    setUsers(
                      users.map((user) => {
                        return user.userId === loginUser.userId
                          ? updateUser
                          : user;
                      }),
                    );
                  } else {
                    const changePasswordUser = users.find((user) => {
                      return user.userName === userName;
                    });
                    if (changePasswordUser === undefined) {
                      setUserNotFound(true);
                      return;
                    }
                    const updateUser = {
                      ...changePasswordUser,
                      password: newPassword,
                    };
                    setUsers(
                      users.map((user) => {
                        return user.userId === changePasswordUser.userId
                          ? updateUser
                          : user;
                      }),
                    );
                  }
                  cancelPasswordChange();
                }}
              >
                変更を保存する
              </button>
            </div>
          </div>
        ) : (
          /* 新しいパスワード入力画面 */
          <>
            <button className="password-close" onClick={cancelPasswordChange}>
              ×
            </button>

            <span className="password-modal-icon">🔒</span>

            <span className="password-subtitle">ACCOUNT SECURITY</span>

            <h2>NEW PASSWORD</h2>

            <p className="password-description">
              新しいパスワードを設定しましょう
            </p>

            {/* 新しいパスワード */}
            <div className="password-input-group">
              <label>NEW PASSWORD</label>

              <div className="password-input-wrapper">
                <input
                  type={showNewPassword ? "text" : "password"}
                  placeholder="New Password"
                  value={newPassword}
                  onChange={(e) => {
                    newPasswordInput(e);
                    setPasswordMismatch(false);
                  }}
                />

                <button
                  className="password-toggle"
                  onClick={() => {
                    setShowNewPassword(!showNewPassword);
                  }}
                >
                  {showNewPassword ? <EyeOff /> : <Eye />}
                </button>
              </div>
            </div>

            {/* 確認用パスワード */}
            <div className="password-input-group">
              <label>CONFIRM PASSWORD</label>

              <div className="password-input-wrapper">
                <input
                  type={showSecondPassword ? "text" : "password"}
                  placeholder="Confirm Password"
                  value={secondNewPassword}
                  onChange={(e) => {
                    secondNewPasswordInput(e);
                    setPasswordMismatch(false);
                  }}
                />

                <button
                  className="password-toggle"
                  onClick={() => {
                    setShowSecondPassword(!showSecondPassword);
                  }}
                >
                  {showSecondPassword ? <EyeOff /> : <Eye />}
                </button>
              </div>
            </div>

            {/* パスワード不一致 */}
            {passwordMismatch && (
              <p className="password-error">パスワードが一致しません。</p>
            )}

            {/* ボタン */}
            <button
              className="password-button password-button-primary password-submit"
              onClick={() => {
                if (newPassword === secondNewPassword) {
                  setPasswordConfirm(true);
                  setPasswordMismatch(false);
                } else {
                  setPasswordMismatch(true);
                }
              }}
              disabled={
                newPassword.trim() === "" || secondNewPassword.trim() === ""
              }
            >
              変更内容を確認する →
            </button>

            <button
              className="password-cancel-link"
              onClick={cancelPasswordChange}
            >
              キャンセル
            </button>
          </>
        )}
      </div>
    </div>
  );
}
