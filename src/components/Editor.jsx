import MonacoEditor from "@monaco-editor/react"

function Editor() {
  return (
    <div className="editor-container">
      <MonacoEditor
        width="100%"
        height="88vh"
        defaultLanguage="javascript"
        theme="vs-dark"
        defaultValue="// Write your React code here"
      />
    </div>
  )
}

export default Editor