import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Message {
  id?: number;
  tripId: number;
  userId: number;
  teamId: number;
  message: string;
  createdAt?: string;
}

@Injectable({ providedIn: 'root' })
export class ChatService {
  private ws: WebSocket | null = null;
  private baseUrl = 'http://localhost:8080/api'; 
  private listeners: ((msg: Message) => void)[] = [];

  constructor(private http: HttpClient) {}

  /** Connect to plain WebSocket for real-time listening updates */
  connect(tripId: number, onMessage: (msg: Message) => void) {
    this.ws = new WebSocket(`ws://localhost:8080/chat/${tripId}`);
    this.listeners.push(onMessage);

    this.ws.onopen = () => {
      console.log('WebSocket connected');
    };

    this.ws.onmessage = (event) => {
      try {
        const msg: Message = JSON.parse(event.data);
        this.listeners.forEach(cb => cb(msg));
      } catch (err) {
        console.error('Invalid WS message received', err);
      }
    };

    this.ws.onclose = () => {
      console.log('WebSocket disconnected');
    };
  }

  /** * FIXED: Send message via HTTP POST mapping 
   * Connects directly to: /api/messages/{tripId}/send
   */
  sendMessage(tripId: number, messagePayload: Message): Observable<any> {
    return this.http.post<any>(
      `${this.baseUrl}/messages/${tripId}/send`, 
      messagePayload, 
      { withCredentials: true }
    );
  }

  /** Disconnect WebSocket safely */
  disconnect() {
    this.ws?.close();
    this.ws = null;
    this.listeners = [];
  }

  /** REST endpoints to fetch history */
  getMessages(tripId: number): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/messages/${tripId}`, { withCredentials: true });
  }

  getAIPlan(tripId: number): Observable<{ plan: string }> {
    return this.http.get<{ plan: string }>(`${this.baseUrl}/messages/${tripId}/generate-plan`, { withCredentials: true });
  }
}