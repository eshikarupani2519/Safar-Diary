////package hackathon.augenblick.TravelPlanner.config;
////
//////import hackathon.augenblick.TravelPlanner.websocket.ChatWebSocketHandler;
////import hackathon.augenblick.TravelPlanner.ChatWebSocketHandler;
////import org.springframework.context.annotation.Configuration;
////import org.springframework.web.socket.config.annotation.*;
////
////@Configuration
////@EnableWebSocket
////public class WebSocketConfig implements WebSocketConfigurer {
////
////    private final ChatWebSocketHandler chatHandler;
////
////    public WebSocketConfig(ChatWebSocketHandler chatHandler) {
////        this.chatHandler = chatHandler;
////    }
////
////    @Override
////    public void registerWebSocketHandlers(WebSocketHandlerRegistry registry) {
////        registry.addHandler(chatHandler, "/chat")
////                .setAllowedOrigins("*");
////    }
////}
//
//package hackathon.augenblick.TravelPlanner.config;
//
//import hackathon.augenblick.TravelPlanner.ChatWebSocketHandler;
//import org.springframework.context.annotation.Configuration;
//import org.springframework.web.socket.config.annotation.*;
//
//@Configuration
//@EnableWebSocket
//public class WebSocketConfig implements WebSocketConfigurer {
//
//    private final ChatWebSocketHandler chatHandler;
//
//    public WebSocketConfig(ChatWebSocketHandler chatHandler) {
//        this.chatHandler = chatHandler;
//    }
//
//    @Override
//    public void registerWebSocketHandlers(WebSocketHandlerRegistry registry) {
//        registry.addHandler(chatHandler, "/chat")
//                .setAllowedOrigins("*");
//    }
//}
