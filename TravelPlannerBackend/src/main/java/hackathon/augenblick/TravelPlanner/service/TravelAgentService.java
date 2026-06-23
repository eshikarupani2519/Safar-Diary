package hackathon.augenblick.TravelPlanner.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.http.*;
import java.util.HashMap;
import java.util.Map;
import java.util.List;

@Service
public class TravelAgentService {

    public Map<String,Object> generate(Long tripId,String preferences,double budget,int days){

        Map<String,Object> result=new HashMap<>();

        result.put("tripId",tripId);
        result.put("suggestion","AI itinerary placeholder");

        return result;
    }
}
