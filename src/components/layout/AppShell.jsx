import Sidebar from './Sidebar';
import MainPanel from './MainPanel';

export default function AppShell(props) {
  return (
    <div className="app-shell">
      <Sidebar
        chats={props.chats}
        activeChatId={props.activeChatId}
        canCreateChat={props.canCreateChat}
        onCreateChat={props.createChat}
        onDeleteChat={props.deleteChat}
        onSelectChat={props.selectChat}
      />
      <MainPanel
        activeChat={props.activeChat}
        appendMessage={props.appendMessage}
      />
    </div>
  );
}
