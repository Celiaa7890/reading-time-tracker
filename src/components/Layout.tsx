import { NavLink, Outlet } from "react-router-dom";

const navItems = [
  { path: "/", label: "仪表盘" },
  { path: "/timer", label: "计时" },
  { path: "/records", label: "记录" },
  { path: "/books", label: "书籍" },
  { path: "/stats", label: "统计" }
];

export const Layout = () => (
  <div className="min-h-screen bg-warmBg text-warmText">
    <header className="sticky top-0 z-10 border-b border-warmAccent/20 bg-warmBg/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
        <h1 className="text-xl font-semibold">阅读时长追踪</h1>
        <nav className="flex flex-wrap gap-2">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `rounded-xl px-3 py-2 text-sm transition-all duration-250 ${
                  isActive ? "bg-warmPrimary text-white" : "bg-warmCard hover:bg-warmAccent/20"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
    <main className="mx-auto max-w-6xl px-4 py-6">
      <Outlet />
    </main>
  </div>
);
