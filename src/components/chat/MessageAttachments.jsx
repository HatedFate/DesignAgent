export default function MessageAttachments({ attachments = [] }) {
  if (!attachments.length) return null;

  return (
    <div className="attachment-list">
      {attachments.map((file) => (
        <a key={file.url} className="attachment-item" href={file.url} target="_blank" rel="noreferrer">
          {file.name}
        </a>
      ))}
    </div>
  );
}
