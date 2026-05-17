import { useState } from "react"

import Navbar from "./components/Navbar"
import Editor from "./components/Editor"
import Preview from "./components/Preview"
import Footer from "./components/Footer"

import "./App.css"

function App() {

  const [darkMode, setDarkMode] = useState(true)

  const runCode = () => {
    alert("alert alert")
  }

  const toggleTheme = () => {
    setDarkMode(!darkMode)
  }

  return (
    <div className={darkMode ? "dark" : "light"}>

      <Navbar
        runCode={runCode}
        toggleTheme={toggleTheme}
        darkMode={darkMode}
      />

      <div className="container">
        <Editor />
        <Preview />
      </div>

      <Footer />

    </div>
  )
}

export default App