import { formatTime } from '../../utils/formatTime';
import MessageAttachments from './MessageAttachments';

export default function MessageBubble({ message }) {
  return (
    <div className={`message-row ${message.role}`}>
      <div className="message-bubble">
        <div className="message-meta">
          <span className="message-role">{message.role}</span>
          <span className="message-time">{formatTime(message.createdAt)}</span>
        </div>
        {message.content && <div className="message-content">{message.content}</div>}
        <MessageAttachments attachments={message.attachments} />
      </div>
    </div>
  );
}
