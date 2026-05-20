import { NavLink } from 'react-router-dom'

function NavItem({ to, label }: { to: string; label: string }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        isActive
          ? 'text-primary dark:text-inverse-primary border-b-2 border-secondary font-bold pb-1 hover:text-secondary dark:hover:text-secondary-fixed transition-colors duration-300 scale-95 active:opacity-80 transition-transform'
          : 'text-on-surface-variant dark:text-outline-variant font-medium pb-1 hover:text-secondary dark:hover:text-secondary-fixed transition-colors duration-300 scale-95 active:opacity-80 transition-transform'
      }
    >
      {label}
    </NavLink>
  )
}

export function TopNavBar() {
  return (
    <header className="w-full top-0 sticky z-50 bg-surface/80 backdrop-blur-md flat no shadows bg-surface dark:bg-surface">
      <div className="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-6 max-w-screen-2xl mx-auto">
        <NavLink
          to="/"
          className="font-display-lg text-display-lg font-bold tracking-tight text-primary dark:text-inverse-primary"
          style={{ fontSize: 32 }}
        >
          Ofertropia
        </NavLink>

        <nav className="hidden md:flex gap-8 items-center font-label-md text-label-md">
          <NavItem to="/" label="Explorar" />
          <NavItem to="/gangas" label="Gangas" />
        </nav>

        <div className="flex gap-4 items-center text-primary dark:text-inverse-primary">
          <button className="hover:text-secondary dark:hover:text-secondary-fixed transition-colors duration-300 scale-95 active:opacity-80 transition-transform" aria-label="Search">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>
              search
            </span>
          </button>
          <button className="hover:text-secondary dark:hover:text-secondary-fixed transition-colors duration-300 scale-95 active:opacity-80 transition-transform" aria-label="Account">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>
              account_circle
            </span>
          </button>
        </div>
      </div>
    </header>
  )
}
