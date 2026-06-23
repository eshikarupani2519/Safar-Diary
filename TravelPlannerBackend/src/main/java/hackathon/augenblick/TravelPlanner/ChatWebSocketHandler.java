package hackathon.augenblick.TravelPlanner;

import org.springframework.stereotype.Component;
import org.springframework.web.socket.*;
import org.springframework.web.socket.handler.TextWebSocketHandler;
import hackathon.augenblick.TravelPlanner.model.Message;
import tools.jackson.databind.ObjectMapper;

import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;

@Component
public class ChatWebSocketHandler extends TextWebSocketHandler {

    private final List<WebSocketSession> sessions = new CopyOnWriteArrayList<>();

    @Override
    public void afterConnectionEstablished(WebSocketSession session) {
        sessions.add(session);
        System.out.println("New WebSocket connection: " + session.getId());
    }

    @Override
    protected void handleTextMessage(WebSocketSession session, TextMessage message) throws Exception {
        // Just broadcast the incoming JSON string to all connected clients
        String payload = message.getPayload();

        for (WebSocketSession s : sessions) {
            if (s.isOpen()) {
                s.sendMessage(new TextMessage(payload));
            }
        }
    }

    @Override
    public void afterConnectionClosed(WebSocketSession session, CloseStatus status) {
        sessions.remove(session);
        System.out.println("WebSocket closed: " + session.getId());
    }
    public void broadcast(String jsonMessage) {
        for (WebSocketSession s : sessions) {
            if (s.isOpen()) {
                try {
                    s.sendMessage(new TextMessage(jsonMessage));
                } catch (Exception e) {
                    e.printStackTrace();
                }
            }
        }
    }
    public void broadcast(Message message) {

        try {

            ObjectMapper mapper = new ObjectMapper();

            String json = mapper.writeValueAsString(message);

            broadcast(json);

        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}