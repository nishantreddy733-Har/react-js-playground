function Navbar({ runCode, toggleTheme, darkMode }) {
  return (
    <nav className="navbar">

      <h2>⚛️ React Playground</h2>

      <div className="nav-buttons">

        <button onClick={runCode}>
          ▶ Run Code
        </button>

        <button onClick={toggleTheme}>
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>

      </div>

    </nav>
  )
}

export default Navbar