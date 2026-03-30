import { useMemo, useState } from 'react';
import {
  createInitialChat,
  defaultAssistantMessage,
  initialChats,
  isUntouchedChat
} from '../state/chatStore';

export function useChats() {
  const [chats, setChats] = useState(initialChats);
  const [activeChatId, setActiveChatId] = useState(initialChats[0]?.id ?? null);

  const activeChat = useMemo(() => {
    return chats.find((chat) => chat.id === activeChatId) || null;
  }, [chats, activeChatId]);

  const canCreateChat = useMemo(() => {
    return !chats.some((chat) => isUntouchedChat(chat));
  }, [chats]);

  function createChat() {
    if (!canCreateChat) return;

    const chat = createInitialChat();

    setChats((prev) => [chat, ...prev]);
    setActiveChatId(chat.id);
  }

  function selectChat(chatId) {
    setActiveChatId(chatId);
  }

  function deleteChat(chatId) {
    if (chats.length <= 1) return;

    const chatIndex = chats.findIndex((chat) => chat.id === chatId);
    if (chatIndex === -1) return;

    const nextChats = chats.filter((chat) => chat.id !== chatId);
    setChats(nextChats);

    if (activeChatId === chatId) {
      const fallbackChat = nextChats[Math.min(chatIndex, nextChats.length - 1)] || null;
      setActiveChatId(fallbackChat?.id ?? null);
    }
  }

  function appendMessage(chatId, message) {
    setChats((prev) => {
      return prev.map((chat) => {
        if (chat.id !== chatId) return chat;

        const shouldUpdateTitle =
          message.role === 'user' &&
          (chat.title === 'New Chat' || chat.messages.every((item) => item.content === defaultAssistantMessage));

        return {
          ...chat,
          title: shouldUpdateTitle ? message.content.slice(0, 24) || 'New Chat' : chat.title,
          messages: [...chat.messages, message]
        };
      });
    });
  }

  return {
    chats,
    activeChat,
    activeChatId,
    canCreateChat,
    createChat,
    deleteChat,
    selectChat,
    appendMessage
  };
}