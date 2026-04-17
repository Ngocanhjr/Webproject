import { useState } from "react";
import { NavLink } from "react-router-dom";
import navcss from "./Navigation.module.css";

export default function Navigation() {
  const [compassActive, setCompassActive] = useState(false);

  return (
    <nav>
      <div className={navcss["layout-navigation"]}>
        <div className={navcss["top-bar"]}>
          <a href="/">
            <img className={navcss["logo"]} src="/logo_nobg.svg" alt="logo" />
          </a>
        </div>

        <div className={navcss["center-bar"]}>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `${navcss["iconprivate"]} ${isActive ? navcss["active"] : ""}`
            }
          >
            {({ isActive }) => (
              <img
                src={isActive ? "homeIconActive.svg" : "homeIcon.svg"}
                alt="home"
              />
            )}
          </NavLink>

          <NavLink
            to="/search"
            className={({ isActive }) =>
              `${navcss["iconprivate"]} ${isActive ? navcss["active"] : ""}`
            }
          >
            <img src="/search.svg" alt="search" className={navcss.searchIcon} />
          </NavLink>

          <NavLink
            to="/post"
            className={({ isActive }) =>
              `${navcss["iconprivate"]} ${isActive ? navcss["active"] : ""}`
            }
          >
            {({ isActive }) => (
              <img
                src={isActive ? "plusIconActive.svg" : "plusIcon.svg"}
                alt="plus"
              />
            )}
          </NavLink>

          <NavLink
            to="/user"
            className={({ isActive }) =>
              `${navcss["iconprivate"]} ${isActive ? navcss["active"] : ""}`
            }
          >
            {({ isActive }) => (
              <img
                src={isActive ? "userIconActive.svg" : "userIcon.svg"}
                alt="user"
              />
            )}
          </NavLink>
        </div>

        <div className={navcss["bottom-bar"]}>
          <div
            className={`${navcss["bar"]} ${
              compassActive ? navcss["active"] : ""
            }`}
            onClick={() => setCompassActive((current) => !current)}
          >
            <img src="/compass-regular-full.svg" alt="explore" />
          </div>
        </div>
      </div>
    </nav>
  );
}
