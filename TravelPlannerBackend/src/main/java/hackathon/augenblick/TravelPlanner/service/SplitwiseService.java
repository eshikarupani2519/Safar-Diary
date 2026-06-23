package hackathon.augenblick.TravelPlanner.service;

import hackathon.augenblick.TravelPlanner.repository.SplitwiseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class SplitwiseService {

    @Autowired
    SplitwiseRepository repository;

    public Map<Integer,Double> calculateSettlement(int tripId){

        double totalExpense = repository.getTotalExpense(tripId);

        int members = repository.getTeamMembersCount(tripId);

        double share = totalExpense / members;

        List<Map<String,Object>> payments = repository.getUserPayments(tripId);

        Map<Integer,Double> result = new HashMap<>();

        for(Map<String,Object> p : payments){

            int userId = (int)p.get("user_id");

            double paid = ((Number)p.get("paid")).doubleValue();

            result.put(userId, paid - share);
        }

        return result;
    }
}