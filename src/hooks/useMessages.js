import { useState } from 'react';
import { sendChatMessage } from '../api/chatApi';
import { getSessionId } from '../api/sessionApi';
import { uploadFiles } from '../api/uploadApi';
import { makeId } from '../utils/makeId';

export function useMessages({ activeChat, appendMessage }) {
  const [isLoading, setIsLoading] = useState(false);

  async function sendMessage(text, files) {
    if (!activeChat) return false;
    if (!text.trim() && files.length === 0) return false;

    setIsLoading(true);

    try {
      const uploadedFiles = files.length ? await uploadFiles(files) : [];

      const userMessage = {
        id: makeId('msg'),
        role: 'user',
        content: text,
        attachments: uploadedFiles,
        createdAt: new Date().toISOString()
      };

      appendMessage(activeChat.id, userMessage);

      const response = await sendChatMessage({
        message: text,
        sessionId: getSessionId(),
        attachments: uploadedFiles,
        context: {
          chatId: activeChat.id,
        }
      });

      const assistantMessage = {
        id: makeId('msg'),
        role: 'assistant',
        content: response.message,
        attachments: [],
        createdAt: new Date().toISOString()
      };

      appendMessage(activeChat.id, assistantMessage);
      return true;
    } catch (err) {
      console.error('sendMessage failed', err);
      return false;
    } finally {
      setIsLoading(false);
    }
  }

  return {
    isLoading,
    sendMessage
  };
}
