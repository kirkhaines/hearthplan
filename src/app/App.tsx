import { HashRouter, Link, Route, Routes } from 'react-router-dom'
import { useState } from 'react'
import AboutPage from '../features/about/AboutPage'
import HelpPage from '../features/about/HelpPage'
import LicensePage from '../features/about/LicensePage'
import CalendarPage from '../features/calendar/CalendarPage'
import HomePage from '../features/home/HomePage'
import TasksPage from '../features/tasks/TasksPage'

const NotFound = () => (
  <section className="stack">
    <h1>Page not found</h1>
    <Link className="link" to="/">
      Back to HearthPlan
    </Link>
  </section>
)

const AppShell = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="app">
      <header className="nav">
        <div className="brand">
          <Link to="/">HearthPlan</Link>
          <span
            className="wip-badge"
            title="This project is a work in progress. Features and workflows are not complete yet."
          >
            <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
              <path
                d="M12 3l9 16H3L12 3z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path d="M12 9v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="12" cy="16.5" r="1" fill="currentColor" />
            </svg>
            WIP
          </span>
        </div>
        <nav className="nav-links">
          <Link to="/tasks">Tasks</Link>
          <Link to="/calendar">Calendar</Link>
          <div className="menu">
            <button
              className="link-button"
              type="button"
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <svg
                className="menu-icon"
                viewBox="0 0 24 24"
                width="20"
                height="20"
                aria-hidden="true"
              >
                <path
                  d="M12 3.5l1.2 2.4a6.9 6.9 0 0 1 2 0.8l2.5-0.6 1.3 2.2-1.9 1.6a7 7 0 0 1 0 2.3l1.9 1.6-1.3 2.2-2.5-0.6a6.9 6.9 0 0 1-2 0.8L12 20.5l-1.2-2.4a6.9 6.9 0 0 1-2-0.8l-2.5 0.6-1.3-2.2 1.9-1.6a7 7 0 0 1 0-2.3L4.9 8.5l1.3-2.2 2.5 0.6a6.9 6.9 0 0 1 2-0.8L12 3.5z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <circle
                  cx="12"
                  cy="12"
                  r="3.25"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </svg>
              <span className="sr-only">Menu</span>
            </button>
            {menuOpen ? (
              <div className="menu-panel" role="menu">
                <Link to="/help" role="menuitem" onClick={() => setMenuOpen(false)}>
                  Help
                </Link>
                <Link to="/about" role="menuitem" onClick={() => setMenuOpen(false)}>
                  About
                </Link>
                <Link to="/license" role="menuitem" onClick={() => setMenuOpen(false)}>
                  Licensing
                </Link>
              </div>
            ) : null}
          </div>
        </nav>
      </header>
      <main className="container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tasks" element={<TasksPage />} />
          <Route path="/calendar" element={<CalendarPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/help" element={<HelpPage />} />
          <Route path="/license" element={<LicensePage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="app-footer">
        <div className="app-footer-content">
          <span>© 2026 Kirk Haines. HearthPlan is a trademark of Kirk Haines.</span>
          <span>
            Provided "as is", without warranties of any kind. No liability for damages arising from
            use.
          </span>
          <Link className="link" to="/license">
            Licensing
          </Link>
        </div>
      </footer>
    </div>
  )
}

const App = () => (
  <HashRouter>
    <AppShell />
  </HashRouter>
)

export default App
