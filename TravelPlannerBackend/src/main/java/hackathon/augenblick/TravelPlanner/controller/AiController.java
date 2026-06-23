package hackathon.augenblick.TravelPlanner.controller;

import hackathon.augenblick.TravelPlanner.service.TravelAgentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/ai")
public class AiController {

    @Autowired
    private TravelAgentService service;

    @PostMapping("/generate-itinerary")
    public Map<String,Object> generate(@RequestBody Map<String,Object> req){

        Long tripId=Long.valueOf(req.get("tripId").toString());
        String preferences=req.get("preferences").toString();
        double budget=Double.parseDouble(req.get("budget").toString());
        int days=Integer.parseInt(req.get("days").toString());

        return service.generate(tripId,preferences,budget,days);
    }
}