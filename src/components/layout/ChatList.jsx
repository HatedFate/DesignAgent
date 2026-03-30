import ChatListItem from './ChatListItem';

export default function ChatList({ chats, activeChatId, onDeleteChat, onSelectChat }) {
  return (
    <div className="chat-list">
      {chats.map((chat) => (
        <ChatListItem
          canDelete={chats.length > 1}
          key={chat.id}
          chat={chat}
          isActive={chat.id === activeChatId}
          onDelete={() => onDeleteChat(chat.id)}
          onClick={() => onSelectChat(chat.id)}
        />
      ))}
    </div>
  );
}
