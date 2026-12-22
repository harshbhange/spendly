import { NavLink } from "react-router"
import { FiGrid, FiRepeat } from "react-icons/fi"
import { useSideBar } from "@/context/sidebar.context"

const navItems = [
  {
    title: "Dashboard",
    path: "/dashboard",
    icon: FiGrid,
  },
  {
    title: "Transactions",
    path: "/transactions",
    icon: FiRepeat,
  },
]


export function DashboardSidebar() {
  const { isOpen } = useSideBar()
  return (
    <aside className={`${isOpen ? "left-0" : "-left-80"} ` + " z-100 fixed  md:static h-full w-64 shrink-0 flex-col border-r bg-card p-4 md:flex transition-all duration-300"}>
      {/* Logo */}
      <div className="mb-10 px-3">
        <h1 className="text-2xl font-bold tracking-tight">
          Spendly<span className="text-primary">.</span>
        </h1>
        <p className="text-xs text-muted-foreground">
          Personal Finance Tracker
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2">
        <p className="mb-3 px-3 text-xs font-semibold text-muted-foreground uppercase">
          Menu
        </p>

        {navItems.map((item) => {
          const Icon = item.icon

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                }`
              }
            >
              <Icon size={18} />
              {item.title}
            </NavLink>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="border-t pt-4 mt-auto md:mt-auto">
        <p className="px-3 text-xs text-muted-foreground">Spendly v1.0</p>
      </div>
    </aside>
  )
}
