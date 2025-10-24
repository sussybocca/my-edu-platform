import React, { useRef, useEffect } from 'react';
import * as monaco from 'monaco-editor';

function CodeEditor({ code, onChange, language = 'javascript' }) {
  const editorRef = useRef();

  useEffect(() => {
    const editor = monaco.editor.create(editorRef.current, {
      value: code || '',
      language,
      theme: 'vs-dark',
      automaticLayout: true
    });

    editor.onDidChangeModelContent(() => {
      onChange(editor.getValue());
    });

    return () => editor.dispose();
  }, []);

  return <div ref={editorRef} className="w-full h-80 border rounded" />;
}

export default CodeEditor;
