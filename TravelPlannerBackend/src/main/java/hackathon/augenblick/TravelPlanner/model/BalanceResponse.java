package hackathon.augenblick.TravelPlanner.model;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
@AllArgsConstructor
public class BalanceResponse {

    private List<UserBalance> balances;
    private List<Settlement> settlements;
}
