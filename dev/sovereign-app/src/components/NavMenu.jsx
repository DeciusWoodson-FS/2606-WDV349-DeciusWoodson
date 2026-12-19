import { useEffect, useRef, useState } from "react";
import { NavLink, useNavigate } from "react-router";
import { authClient } from "../lib/authClient";

const LINKS = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/skill-tree", label: "Skill Tree" },
  { to: "/profile", label: "Profile" },
];

// The hamburger menu shared by every signed-in page. It opens the same list
// everywhere, so the icon never does something different depending on the page.
export default function NavMenu() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [logOutError, setLogOutError] = useState(null);
  const menuRef = useRef(null);

  // Close the menu on Escape or a click anywhere outside it.
  useEffect(() => {
    if (!open) return;
    const handleKey = (e) => e.key === "Escape" && setOpen(false);
    const handleClick = (e) => {
      if (!menuRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("keydown", handleKey);
    document.addEventListener("mousedown", handleClick);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("mousedown", handleClick);
    };
  }, [open]);

  // Ends the session on the server, which also clears the session cookie.
  // If the API can't be reached, the user simply stays signed in.
  const handleLogOut = async () => {
    setLogOutError(null);
    try {
      const { error } = await authClient.signOut();
      if (!error) {
        navigate("/login", { replace: true });
        return;
      }
    } catch {
      // Sign-out didn't reach the server, so the session is still valid.
    }
    setLogOutError("Couldn't log out. Please try again.");
  };

  const itemClass =
    "block w-full text-left px-5 py-3 font-heading tracking-widest uppercase text-sm transition-colors hover:bg-blue-900/50 hover:text-white";

  return (
    <div ref={menuRef} className="relative mt-2 pointer-events-auto">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="nav-menu"
        title="Menu"
        className="cursor-pointer group p-1"
        onClick={() => setOpen((o) => !o)}
      >
        <div className="flex flex-col gap-2">
          <div className="w-10 h-1 bg-white group-hover:bg-blue-500 transition-colors"></div>
          <div className="w-10 h-1 bg-white group-hover:bg-blue-500 transition-colors"></div>
          <div className="w-10 h-1 bg-white group-hover:bg-blue-500 transition-colors"></div>
        </div>
      </button>

      {open && (
        <nav
          id="nav-menu"
          className="absolute right-0 top-full mt-3 w-56 z-50 bg-neutral-950/95 border border-neutral-600 shadow-2xl"
        >
          <ul>
            {LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `${itemClass} ${isActive ? "text-blue-400 border-l-2 border-blue-500" : "text-neutral-300"}`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
            <li>
              <NavLink
                to="/dashboard"
                state={{ showGuide: true }}
                onClick={() => setOpen(false)}
                className={`${itemClass} text-neutral-300`}
              >
                How it works
              </NavLink>
            </li>
            <li className="border-t border-neutral-700">
              <button
                type="button"
                onClick={handleLogOut}
                className={`${itemClass} text-red-300 hover:bg-red-900/40`}
              >
                Log out
              </button>
            </li>
          </ul>
          {logOutError && (
            <p role="alert" className="px-5 pb-3 font-cambria text-sm text-red-400">
              {logOutError}
            </p>
          )}
        </nav>
      )}
    </div>
  );
}
