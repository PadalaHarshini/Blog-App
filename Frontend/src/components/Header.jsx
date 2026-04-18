import { NavLink, useNavigate } from "react-router";
import { userAuth } from "../stores/userAuth";

function Header() {
  const navigate = useNavigate();
  const currentuser = userAuth((state) => state.currentuser);
  const isAuthenticated = userAuth((state) => state.isAuthenticated);
  const logout = userAuth((state) => state.logout);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <div className="flex justify-between items-center px-6 bg-blue-300 p-4">
      <h2 className="text-xl font-bold text-slate-900">Blog App</h2>
      <nav>
        <ul className="flex gap-6 text-lg font-semibold items-center">
          <li>
            <NavLink to="/">Home</NavLink>
          </li>
          {!isAuthenticated && (
            <>
              <li>
                <NavLink to="register">Register</NavLink>
              </li>
              <li>
                <NavLink to="login">Login</NavLink>
              </li>
            </>
          )}
          {isAuthenticated && currentuser?.role === "AUTHOR" && (
            <>
              <li>
                <NavLink to="authorprofile">Author Profile</NavLink>
              </li>
              <li>
                <NavLink to="addArticle">Add Article</NavLink>
              </li>
            </>
          )}
          {isAuthenticated && currentuser?.role === "USER" && (
            <li>
              <NavLink to="userprofile">User Profile</NavLink>
            </li>
          )}
          {isAuthenticated && (
            <li>
              <button onClick={handleLogout} className="rounded bg-slate-800 px-3 py-1 text-white">
                Logout
              </button>
            </li>
          )}
        </ul>
      </nav>
    </div>
  );
}

export default Header;
