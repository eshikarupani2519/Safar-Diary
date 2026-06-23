package hackathon.augenblick.TravelPlanner.model;

import lombok.*;

import java.time.LocalDateTime;
@Getter
@Setter
public class Message {
    private int id;
    private Long tripId;
    private Long userId;
    private String message;
    private LocalDateTime createdAt;
}
