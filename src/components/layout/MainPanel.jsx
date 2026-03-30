import TopBar from './TopBar';
import EmptyState from './EmptyState';
import ChatWindow from '../chat/ChatWindow';

export default function MainPanel({ activeChat, appendMessage }) {
  if (!activeChat) {
    return (
      <main className="main-panel">
        <EmptyState />
      </main>
    );
  }

  return (
    <main className="main-panel">
      <TopBar title={activeChat.title} />
      <ChatWindow activeChat={activeChat} appendMessage={appendMessage} />
    </main>
  );
}
