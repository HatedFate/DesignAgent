import { apiClient } from './client';

export async function sendChatMessage(payload) {
  const response = await apiClient.post('/chat/message', {
    message: payload.message,
    session_id: payload.sessionId,
    attachments: payload.attachments || [],
    context: payload.context || {}
  });

  return {
    message: response.data?.message || '',
    toolCalls: response.data?.tool_calls || [],
    metadata: response.data?.metadata || {}
  };
}