import { useContext, useState } from "react";
import { UserContext } from "../context/UserContext";
import "../css/Account.css";

export default function Account() {
  const { loginUser } = useContext(UserContext);
  const [passwordView, setPasswordView] = useState(false);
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
          </div>
          <div className="account-divider"></div>

          <div className="account-info-list">
            <div className="account-info-item">
              <span>USERNAME</span>
              <strong>{loginUser.userName}</strong>
            </div>

            <div className="account-info-item">
              <span>PASSWORD</span>
              <strong
                onClick={() => {
                  setPasswordView(true);
                }}
              >
                ••••••••
              </strong>
            </div>

            <div className="account-info-item">
              <span>REGISTERED DATE</span>
              <strong>{loginUser.isRegisterDate}</strong>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
