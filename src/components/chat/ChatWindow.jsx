import MessageList from './MessageList';
import Composer from './Composer';
import { useMessages } from '../../hooks/useMessages';

export default function ChatWindow({ activeChat, appendMessage }) {
  const { isLoading, sendMessage } = useMessages({ activeChat, appendMessage });

  return (
    <div className="chat-window">
      <MessageList messages={activeChat.messages} isLoading={isLoading} />
      <Composer onSend={sendMessage} disabled={isLoading} />
    </div>
  );
}
