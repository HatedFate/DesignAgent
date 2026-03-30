import { useComposer } from '../../hooks/useComposer';
import UploadButton from '../upload/UploadButton';
import UploadPreviewList from '../upload/UploadPreviewList';

export default function Composer({ onSend, disabled }) {
  const { text, files, updateText, addFiles, removeFile, clearComposer } = useComposer();

  async function submitMessage() {
    if (!text.trim() && files.length === 0) {
      return;
    }

    clearComposer();
    await onSend(text, files);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    await submitMessage();
  }

  async function handleKeyDown(event) {
    if (event.key !== 'Enter' || event.shiftKey || event.nativeEvent.isComposing) {
      return;
    }

    event.preventDefault();

    if (!disabled) {
      await submitMessage();
    }
  }

  return (
    <form className="composer" onSubmit={handleSubmit}>
      <UploadPreviewList files={files} onRemoveFile={removeFile} />
      <div className="composer-row">
        <UploadButton onFilesSelected={addFiles} />
        <textarea
          className="composer-input"
          value={text}
          onChange={(event) => updateText(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Message DesignAgentApp"
          rows={1}
        />
        <button className="send-button" type="submit" disabled={disabled}>
          Send
        </button>
      </div>
    </form>
  );
}
