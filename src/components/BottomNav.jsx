import { NavLink } from "react-router-dom";
import { navItems } from "../data/mockData";
import { CreateIcon, renderNavIcon } from "./icons";

function BottomNav() {
  return (
    <div className="navbar">
      {navItems.map((item) =>
        item.icon === "create" ? (
          <div key={item.to} className="ni">
            <NavLink
              className={({ isActive }) =>
                `create-pill ${isActive ? "active-create" : ""}`
              }
              to={item.to}
            >
              <CreateIcon />
            </NavLink>
          </div>
        ) : (
          <NavLink
            key={item.to}
            className={({ isActive }) => `ni ${isActive ? "on" : ""}`}
            to={item.to}
            end={item.to === "/"}
          >
            {({ isActive }) => (
              <>
                <div className="ni-icon">{renderNavIcon(item.icon, isActive)}</div>
                <span>{item.label}</span>
                {isActive ? <div className="ni-dot" /> : null}
              </>
            )}
          </NavLink>
        ),
      )}
    </div>
  );
}

export default BottomNav;
