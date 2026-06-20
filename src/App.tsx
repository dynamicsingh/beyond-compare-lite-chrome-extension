import { useEffect, useRef, useState } from "react";
import { monaco } from "./lib/monacoSetup";

const LANGUAGES = [
  "plaintext",
  "json",
  "javascript",
  "typescript",
  "html",
  "css",
  "xml",
  "markdown",
  "yaml",
  "sql",
  "python",
  "java",
  "go",
  "rust",
  "shell",
];

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const editorRef = useRef<monaco.editor.IStandaloneDiffEditor | null>(null);
  const originalModel = useRef<monaco.editor.ITextModel | null>(null);
  const modifiedModel = useRef<monaco.editor.ITextModel | null>(null);

  const [language, setLanguage] = useState("plaintext");
  const [wrap, setWrap] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  // Create the diff editor once. Both sides are editable so you can paste/type.
  useEffect(() => {
    if (!containerRef.current) return;

    const original = monaco.editor.createModel("", "plaintext");
    const modified = monaco.editor.createModel("", "plaintext");
    originalModel.current = original;
    modifiedModel.current = modified;

    const editor = monaco.editor.createDiffEditor(containerRef.current, {
      theme: "vs", // light by default; managed by the theme effect below
      automaticLayout: true,
      originalEditable: true, // left pane editable
      readOnly: false, // right pane editable
      renderSideBySide: true,
      ignoreTrimWhitespace: false,
      scrollBeyondLastLine: false,
      minimap: { enabled: false },
      wordWrap: "off",
    });
    editor.setModel({ original, modified });
    editorRef.current = editor;

    return () => {
      editor.dispose();
      original.dispose();
      modified.dispose();
      editorRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (originalModel.current) {
      monaco.editor.setModelLanguage(originalModel.current, language);
    }
    if (modifiedModel.current) {
      monaco.editor.setModelLanguage(modifiedModel.current, language);
    }
  }, [language]);

  useEffect(() => {
    editorRef.current?.updateOptions({ wordWrap: wrap ? "on" : "off" });
  }, [wrap]);

  // Apply theme to both Monaco and the app chrome.
  useEffect(() => {
    monaco.editor.setTheme(theme === "light" ? "vs" : "vs-dark");
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const swap = () => {
    const o = originalModel.current;
    const m = modifiedModel.current;
    if (!o || !m) return;
    const tmp = o.getValue();
    o.setValue(m.getValue());
    m.setValue(tmp);
  };

  const clear = () => {
    originalModel.current?.setValue("");
    modifiedModel.current?.setValue("");
  };

  return (
    <div className="app">
      <header className="toolbar">
        <strong className="title">Text Compare</strong>
        <div className="options">
          <label>
            Language
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              {LANGUAGES.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
          </label>
          <label className="checkbox">
            <input
              type="checkbox"
              checked={wrap}
              onChange={(e) => setWrap(e.target.checked)}
            />
            Wrap
          </label>
          <button onClick={swap}>Swap</button>
          <button onClick={clear}>Clear</button>
          <button
            onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
            title="Toggle light / dark mode"
          >
            {theme === "light" ? "🌙 Dark" : "☀️ Light"}
          </button>
        </div>
      </header>

      <div className="labels">
        <span>Original — paste or type here</span>
        <span>Changed — paste or type here</span>
      </div>

      <div className="diff-viewer" ref={containerRef} />
    </div>
  );
}
