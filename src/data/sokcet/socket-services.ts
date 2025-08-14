// src/services/isocket-service.ts

export interface ISocketService {
  connect: (url: string, onConnect?: () => void) => void;
  disconnect: () => void;
  subscribe: (topic: string, callback: (message: any) => void) => void;
  unsubscribe: (topic: string) => void;
  sendMessage: (destination: string, body: any) => void;
}
