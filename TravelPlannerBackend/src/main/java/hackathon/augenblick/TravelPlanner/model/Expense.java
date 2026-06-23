package hackathon.augenblick.TravelPlanner.model;

import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

@Getter
@Setter
public class Expense {
    private int id;
    private Long tripId;
    private Long destinationId;
    private String title;
    private String notes;
    private LocalDate date;
    private LocalTime time;
    private Long paidByUserId;
    private double amount;
    private LocalDateTime createdAt;
}
