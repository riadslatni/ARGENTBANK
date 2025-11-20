import React, { useEffect, useState } from "react";
import "./user.css";
import argentBankLogo from "../../assets/argentBankLogo.webp";

import { useDispatch, useSelector } from "react-redux";
import {
  getUserProfile,
  updateUserName,
  logout,
} from "../../redux/authentification/authSlice";

export default function User() {
  const dispatch = useDispatch();
  const { user, token } = useSelector((state) => state.auth);

  const [isEditing, setIsEditing] = useState(false);
  const [newUserName, setNewUserName] = useState("");

  // Charger profil quand token existe
  useEffect(() => {
    if (token) dispatch(getUserProfile());
  }, [dispatch, token]);

  const handleSave = async () => {
    if (!newUserName.trim()) return;

    await dispatch(updateUserName(newUserName));
    await dispatch(getUserProfile());
    setIsEditing(false);
  };

  const handleLogout = () => {
    dispatch(logout());
    window.location.href = "/";
  };

  if (!user) return <p>Chargement des données utilisateur...</p>;

  return (
    <div>
      {/* NAVIGATION */}
      <nav className="main-nav">
        <a className="main-nav-logo" href="/">
          <img className="main-nav-logo-image" src={argentBankLogo} alt="Argent Bank Logo" />
          <h1 className="sr-only">Argent Bank</h1>
        </a>

        <div>
          <a className="main-nav-item" href="/user">
            <i className="fa fa-user-circle"></i>
            {user.userName}
          </a>

          <button
            className="main-nav-item"
            onClick={handleLogout}
            style={{ background: "none", border: "none", color: "white", cursor: "pointer" }}
          >
            <i className="fa fa-sign-out"></i>
            Sign Out
          </button>
        </div>
      </nav>

      {/* MAIN */}
      <main className="main bg-dark">
        {isEditing ? (
          <div className="edit-form">
            <h1>Edit user info</h1>

            <form onSubmit={(e) => { e.preventDefault(); handleSave(); }}>
              <div className="input-wrapper">
                <label>User name:</label>
                <input
                  type="text"
                  value={newUserName}
                  onChange={(e) => setNewUserName(e.target.value)}
                  required
                />
              </div>

              <div className="input-wrapper">
                <label>First name:</label>
                <input type="text" value={user.firstName} disabled />
              </div>

              <div className="input-wrapper">
                <label>Last name:</label>
                <input type="text" value={user.lastName} disabled />
              </div>

              <div className="edit-buttons">
                <button type="submit">Save</button>
                <button type="button" onClick={() => setIsEditing(false)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="header">
            <h1>
              Welcome back<br />
              {user.firstName} {user.lastName}!
            </h1>

            <button
              className="edit-button"
              onClick={() => {
                setNewUserName(user.userName);
                setIsEditing(true);
              }}
            >
              Edit Name
            </button>
          </div>
        )}

        <h2 className="sr-only">Accounts</h2>

        {/* Comptes bancaires */}
        <section className="account">
          <div className="account-content-wrapper">
            <h3 className="account-title">Argent Bank Checking (x8349)</h3>
            <p className="account-amount">$2,082.79</p>
            <p className="account-amount-description">Available Balance</p>
          </div>
          <div className="account-content-wrapper cta">
            <button className="transaction-button">View transactions</button>
          </div>
        </section>

        <section className="account">
          <div className="account-content-wrapper">
            <h3 className="account-title">Argent Bank Savings (x6712)</h3>
            <p className="account-amount">$10,928.42</p>
            <p className="account-amount-description">Available Balance</p>
          </div>
          <div className="account-content-wrapper cta">
            <button className="transaction-button">View transactions</button>
          </div>
        </section>

        <section className="account">
          <div className="account-content-wrapper">
            <h3 className="account-title">Argent Bank Credit Card (x8349)</h3>
            <p className="account-amount">$184.30</p>
            <p className="account-amount-description">Current Balance</p>
          </div>
          <div className="account-content-wrapper cta">
            <button className="transaction-button">View transactions</button>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p className="footer-text">Copyright 2020 Argent Bank</p>
      </footer>
    </div>
  );
}
