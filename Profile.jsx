
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../language/LanguageContext";

function Profile() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const savedProfile = JSON.parse(
    localStorage.getItem("myProfile") || "null"
  );

  const [name, setName] = useState(savedProfile?.name || "");
  const [phone, setPhone] = useState(savedProfile?.phone || "");
  const [email, setEmail] = useState(savedProfile?.email || "");
  const [notifications, setNotifications] = useState(true);
  const [showHelp, setShowHelp] = useState(false);

  function saveProfile() {
    const profile = { name, phone, email };

    localStorage.setItem("myProfile", JSON.stringify(profile));

    alert(t("profileSaved"));
  }

  return (
    <div className="profile-page">
      <header>
        <div className="busgo-logo">
  <img src="/logo.jpg" alt="BusGO Logo" />
  <h2>BusGO</h2>
</div>
        <p>{t("myProfile")}</p>
      </header>

      <main>
        <div className="profile-card">
          <div className="profile-icon">
  <img src="/profile.jpg" alt="Profile" />
</div>
          <h2>{t("myAccount")}</h2>
          <p>{t("manageInformation")}</p>

          <label>{t("fullName")}</label>
          <input
            type="text"
            placeholder={t("enterNamePlaceholder")}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label>{t("phoneNumber")}</label>
          <input
            type="tel"
            placeholder={t("enterPhonePlaceholder")}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <label>{t("emailAddress")}</label>
          <input
            type="email"
            placeholder={t("enterEmail")}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <button onClick={saveProfile}>
            {t("saveChanges")}
          </button>
        </div>

        <div className="settings-card">
          <h3>{t("appSettings")}</h3>

          <label className="setting-option">
            <span>{t("notifications")}</span>
            <input
              type="checkbox"
              checked={notifications}
              onChange={(e) =>
                setNotifications(e.target.checked)
              }
            />
          </label>

          <div className="setting-option">
            <span>{t("helpSupport")}</span>
            <button onClick={() => setShowHelp(true)}>
              {t("view")}
            </button>
          </div>

          <div className="setting-option">
            <span>{t("myTickets")}</span>
            <button onClick={() => navigate("/tickets")}>
              {t("view")}
            </button>
          </div>
        </div>

        <button
          className="home-button"
          onClick={() => navigate("/")}
        >
          {t("backHome")}
        </button>
      </main>

      {showHelp && (
        <div className="dialog-background">
          <div className="dialog-box">
            <h2>{t("helpSupport")}</h2>
            <p>{t("welcomeBusGO")}</p>
            <p>{t("supportMessage")}</p>

            <button onClick={() => setShowHelp(false)}>
              {t("close")}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Profile;
