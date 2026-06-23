package hackathon.augenblick.TravelPlanner.model;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class UserBalance {

    private Long userId;
    private double paid;
    private double share;
    private double balance;
}
