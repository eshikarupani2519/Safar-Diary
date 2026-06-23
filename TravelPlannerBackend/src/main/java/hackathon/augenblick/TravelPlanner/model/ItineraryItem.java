package hackathon.augenblick.TravelPlanner.model;

import lombok.*;

import java.time.LocalDate;
import java.time.LocalTime;

@Getter
@Setter
public class ItineraryItem {
    private Long id;
    private Long tripId;
    private Long destinationId;
    private LocalDate date;
    private LocalTime startTime;
    private LocalTime endTime;
    private String notes;
}
