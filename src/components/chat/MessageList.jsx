import MessageBubble from './MessageBubble';
import TypingRow from './TypingRow';

export default function MessageList({ messages, isLoading }) {
  return (
    <div className="message-list">
      {messages.map((message) => (
        <MessageBubble key={message.id} message={message} />
      ))}
      {isLoading && <TypingRow />}
    </div>
  );
}
