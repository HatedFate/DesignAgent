import { makeId } from '../utils/makeId';

export const defaultAssistantMessage = 'Welcome to DesignAgentApp. Start a new message to begin.';

function createDefaultMessage() {
  return {
    id: makeId('msg'),
    role: 'assistant',
    content: defaultAssistantMessage,
    attachments: [],
    createdAt: new Date().toISOString()
  };
}

export function createInitialChat(overrides = {}) {
  return {
    id: overrides.id ?? makeId('chat'),
    title: overrides.title ?? 'New Chat',
    messages: overrides.messages ?? [createDefaultMessage()]
  };
}

export function isUntouchedChat(chat) {
  return (
    chat.title === 'New Chat' &&
    chat.messages.length === 1 &&
    chat.messages[0]?.role === 'assistant' &&
    chat.messages[0]?.content === defaultAssistantMessage
  );
}

export const initialChats = [
  createInitialChat({
    id: 'chat-welcome',
    title: 'Welcome'
  })
];
