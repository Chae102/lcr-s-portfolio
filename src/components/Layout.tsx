import { Link, NavLink, Outlet } from "react-router-dom";
import { SiGithub } from "react-icons/si";
import { profile } from "../data/profile";

const navItems = [
  { label: "ABOUT", to: "/" },
  { label: "PROJECTS", to: "/projects" },
  { label: "EXPERIENCE", to: "/experience" },
  { label: "SKILLS", to: "/skills" },
  { label: "CONTACT", to: "/contact" },
];

export function Layout() {
  return (
    <div className="site">
      <a className="skip-link" href="#main">
        본문으로 건너뛰기
      </a>
      <header className="topbar">
        <Link className="topbar__brand" to="/">
          {profile.handle}
        </Link>
        <nav className="topbar__nav" aria-label="주요 메뉴">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === "/"} className={({ isActive }) => `topbar__link${isActive ? " is-active" : ""}`}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <a className="topbar__github" href={profile.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub">
          <SiGithub size={22} aria-hidden="true" />
        </a>
      </header>
      <div id="main" className="site__main">
        <Outlet />
      </div>
      <footer className="site-footer">
        <span>© 2026 {profile.handle}</span>
        <span aria-hidden="true">·</span>
        <span>React · TypeScript · Vite</span>
      </footer>
    </div>
  );
}
