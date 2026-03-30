export default function ChatListItem({ chat, isActive, onClick, onDelete, canDelete }) {
  return (
    <div className={`chat-list-item-row ${isActive ? 'active' : ''}`}>
      <button className={`chat-list-item ${isActive ? 'active' : ''}`} onClick={onClick} type="button">
        {chat.title}
      </button>
      <button
        aria-label={`Delete ${chat.title}`}
        className="chat-delete-button"
        disabled={!canDelete}
        onClick={onDelete}
        type="button"
      >
        x
      </button>
    </div>
  );
}
