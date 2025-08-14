// src/config/config-socket.ts
export const SOCKET_URL = 'https://fnb.mysapo.vn/admin/listeners/websocket'; // Thay bằng URL backend của bạn

export const SOCKET_TOPICS = {
  CHAT_ROOM: '/topic/39973',
  PRIVATE: (userId: string) => `/user/${userId}/queue/messages`,
};

export const SOCKET_DESTINATIONS = {
  SEND_CHAT: '/app/chat.send',
};
