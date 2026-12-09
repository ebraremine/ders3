import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Navigation() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <nav className="ana-nav">
      <ul>
        <li>
          <NavLink to="/" end>
            Ana Sayfa
          </NavLink>
        </li>
        <li>
          <NavLink to="/events">Etkinlikler</NavLink>
        </li>

        {user ? (
          <>
            <li>
              <NavLink to="/admin">Yönetim</NavLink>
            </li>
            <li style={{ marginLeft: "auto", color: "#fff", fontWeight: 600 }}>
              {user.name}
            </li>
            <li>
              <button
                type="button"
                onClick={handleLogout}
                style={{
                  background: "transparent",
                  border: "1px solid rgba(255, 255, 255, 0.75)",
                  color: "#fff",
                  padding: "0.35rem 0.75rem",
                  borderRadius: "6px",
                  cursor: "pointer",
                  font: "inherit",
                }}
              >
                Çıkış
              </button>
            </li>
          </>
        ) : (
          <>
            <li style={{ marginLeft: "auto" }}>
              <NavLink to="/login">Giriş</NavLink>
            </li>
            <li>
              <NavLink to="/register">Kayıt Ol</NavLink>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}