import SidebarHeader from './SidebarHeader';
import ChatList from './ChatList';

export default function Sidebar({ chats, activeChatId, canCreateChat, onCreateChat, onDeleteChat, onSelectChat }) {
  return (
    <aside className="sidebar">
      <SidebarHeader canCreateChat={canCreateChat} onCreateChat={onCreateChat} />
      <ChatList
        chats={chats}
        activeChatId={activeChatId}
        onDeleteChat={onDeleteChat}
        onSelectChat={onSelectChat}
      />
    </aside>
  );
}