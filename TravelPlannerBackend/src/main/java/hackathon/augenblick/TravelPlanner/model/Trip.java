package hackathon.augenblick.TravelPlanner.model;

import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Getter
@Setter
public class Trip {

    private Long id;
    private String title;
    private String description;

    private LocalDate startDate;
    private LocalDate endDate;

    private Double totalBudget;

    private Boolean activeYn;
    private Boolean isDelete;

    private Long teamId;
    private Long createdBy;

}