import { useState } from 'react';

export function useComposer() {
  const [text, setText] = useState('');
  const [files, setFiles] = useState([]);

  function updateText(value) {
    setText(value);
  }

  function addFiles(fileList) {
    const nextFiles = Array.from(fileList || []);
    setFiles((prev) => [...prev, ...nextFiles]);
  }

  function removeFile(index) {
    setFiles((prev) => prev.filter((_, fileIndex) => fileIndex !== index));
  }

  function clearComposer() {
    setText('');
    setFiles([]);
  }

  return {
    text,
    files,
    updateText,
    addFiles,
    removeFile,
    clearComposer
  };
}
