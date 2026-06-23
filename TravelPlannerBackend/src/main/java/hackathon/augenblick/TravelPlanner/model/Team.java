package hackathon.augenblick.TravelPlanner.model;

import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.List;

@Getter
@Setter
public class Team {

    private int id;

    private String teamName;

    // members to add in team
   private Long user_id;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;

    private Boolean activeYn;

}