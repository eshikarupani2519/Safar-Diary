package hackathon.augenblick.TravelPlanner.model;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class Destination {

    private Long id;
    private Long tripId;
    private String name;
    private String type;
    private String location;
    private Double estimatedCost;
    private String notes;
    private String hotel;

}