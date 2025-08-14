// src/services/socket-service.ts

import { Client, IMessage } from '@stomp/stompjs';
import { ISocketService } from './socket-services';
import SockJS from 'sockjs-client';
import { logger } from 'react-native-logs';
import DeviceInfo from 'react-native-device-info';


class SocketService implements ISocketService {
    log = logger.createLogger();
    private client: Client | null = null;
    private subscriptions: Map<string, any> = new Map();
    async getInstanceId() {
        var instanceId = await DeviceInfo.getUniqueId();
        return instanceId
    }
    async connect(url: string, onConnect?: () => void) {

        this.client = new Client({
            //webSocketFactory: () => new SockJS('https://fnb.mysapo.vn/admin/listeners/websocket'),
            brokerURL: "wss://fnb.mysapo.vn/admin/listeners/websocket",
            reconnectDelay: 50000,
            connectHeaders: {
                "X-Merchant-Id": "25699",
                "X-Store-Id": "39973",
                "X-Fnb-Token": "7b1298958aec48169c05cd6a003c7d40",
                "X-Type-App": "IOS-Staff",
                "heartBeat": "0,10000",
                "acceptVersion": "1.1,1.2",
                "X-Socket-App": "0",
                "X-Device-Id": await this.getInstanceId(),  
                "X-Version-App": "1.0.0"
            },
            debug: (str) => { console.log(str) },
            onConnect: (frame) => {
                console.log('STOMP connected', frame);
            },
            onStompError: (frame) => {
                console.error('STOMP ERROR', frame.headers['message']);
            },
            onWebSocketClose: (event) => {
                console.log('WebSocket closed', event);
            },
            onWebSocketError: (event) => {
                console.log('WebSocket error', event);
            },
        });
        this.client.activate();
    }

    disconnect() {
        this.client?.deactivate();
        this.subscriptions.clear();
        console.log('🔌 Disconnected from STOMP');
    }

    subscribe(topic: string, callback: (message: IMessage) => void) {
        if (!this.client?.connected) return;

        if (!this.subscriptions.has(topic)) {
            const sub = this.client.subscribe(topic, callback);
            this.subscriptions.set(topic, sub);
            console.log(`📥 Subscribed to topic: ${topic}`);
        }
    }

    unsubscribe(topic: string) {
        const sub = this.subscriptions.get(topic);
        if (sub) {
            sub.unsubscribe();
            this.subscriptions.delete(topic);
            console.log(`🚪 Unsubscribed from topic: ${topic}`);
        }
    }

    sendMessage(destination: string, body: any) {
        if (this.client?.connected) {
            this.client.publish({
                destination,
                body: JSON.stringify(body),
                headers: {
                    "destination": "/topic/39973",
                    "store-id": "39973",
                    "subscription": "/topic/39973",
                    "content-type": "application/json;charset=UTF-8",
                    "content-length": "149",
                    "message-id": "6bbf9ef3-19c0-bd73-5003-34f020fe0d77-12733182"

                }
            });
            console.log(`📤 Sent message to ${destination}`, body);
        }
    }
}

export const socketService = new SocketService();
