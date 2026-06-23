package hackathon.augenblick.TravelPlanner.model;

import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
public class User {
    private Long id;
    private String name;
    private String email;
    private String password;
    private String phone;

    private Boolean activeYn;
}
