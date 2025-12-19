import Navbar from "../components/Navbar";
import "./Common.css";

export default function Profile() {
  const email = "user@gmail.com";

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <>
      <Navbar />

      <div className="page">
        <div className="center-card">
          <div className="page-title">My Profile</div>

          <p className="info-text">
            <strong>Email:</strong> {email}
          </p>

          <button className="btn btn-danger" onClick={logout}>
            Logout
          </button>
        </div>
      </div>
    </>
  );
}
