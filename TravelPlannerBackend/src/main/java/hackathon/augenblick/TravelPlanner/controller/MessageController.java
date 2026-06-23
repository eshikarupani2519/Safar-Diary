package hackathon.augenblick.TravelPlanner.controller;

import hackathon.augenblick.TravelPlanner.ChatWebSocketHandler;
import hackathon.augenblick.TravelPlanner.model.Message;
import hackathon.augenblick.TravelPlanner.repository.UserRepository;
import hackathon.augenblick.TravelPlanner.service.AiTravelService;
import hackathon.augenblick.TravelPlanner.service.MessageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/messages")
public class MessageController {

    @Autowired
    private MessageService service;
    @Autowired
    private UserRepository userRepository;

    @Autowired
    private AiTravelService aiService;

    @Autowired
    private ChatWebSocketHandler chatHandler;

    @PostMapping("/{tripId}/send")
    public ResponseEntity<Map<String, ?>> sendMessage(@PathVariable(name = "tripId") Long tripId,
                                                      @RequestBody Message message, Authentication auth
    ) {

        try {
            message.setTripId(tripId);
            // Get current active user details safely
            var currentUser = userRepository.findByEmail(auth.getName());
            message.setUserId(currentUser.getId());

            service.save(message);
            chatHandler.broadcast(message);

            if(message.getMessage().toLowerCase().contains("@safarai")) {

                List<Message> history =
                        service.getRecentMessages(tripId, 20);

                StringBuilder conversation =
                        new StringBuilder();

                // Instruct the system on identity mappings inside the internal prompt context
                conversation.append("System Context: You are Safar AI (ID 13), a helpful trip assistant. Answer the LATEST user question accurately based on the chat context. Do not copy old replies.\n\nChat History:\n");

                for(Message m : history) {
                    String senderName = "User " + m.getUserId();
                    if (m.getUserId() == 13L) {
                        senderName = "Safar AI";
                    } else {
                        // Dynamically map real names in history so LLM doesn't mix up contexts
                        var userOpt = userRepository.findById(Math.toIntExact(m.getUserId()));
                        if (userOpt.getActiveYn()) {
                            senderName = userOpt.getName(); // Assuming getName() exists in your model
                        }
                    }

                    conversation.append(senderName)
                            .append(": ")
                            .append(m.getMessage())
                            .append("\n");
                }

                // FIX: Separate the actual latest instruction block clearly to break the reply repeat loop
                conversation.append("\n--- IMMEDIATE INSTRUCTION ---\n")
                        .append("The user ")
                        .append(currentUser.getName())
                        .append(" just asked: \"")
                        .append(message.getMessage())
                        .append("\". Process this current prompt fresh and answer directly.");

                String aiReply =
                        aiService.getSuggestion(
                                conversation.toString()
                        );

                Message aiMessage = new Message();
                aiMessage.setTripId(tripId);
                // safar ai as a user is registered as id 13
                aiMessage.setUserId(13L);
                aiMessage.setMessage(aiReply);

                service.save(aiMessage);
                chatHandler.broadcast(aiMessage);
            }
            return ResponseEntity.ok()
                    .body(
                            Map.of(
                                    "body",
                                    "Message sent"
                            )
                    );
        }
        catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(
                            Map.of(
                                    "body",
                                    e.getMessage()
                            )
                    );
        }
    }

    @GetMapping("/{tripId}")
    public ResponseEntity<Map<String, ?>> getMessages(
            @PathVariable Long tripId
    ) {
        try {
            List<Message> messages =
                    service.getMessagesByTrip(tripId);

            return ResponseEntity.ok(
                    Map.of(
                            "body",
                            messages
                    )
            );
        }
        catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(
                            Map.of(
                                    "body",
                                    e.getMessage()
                            )
                    );
        }
    }
}