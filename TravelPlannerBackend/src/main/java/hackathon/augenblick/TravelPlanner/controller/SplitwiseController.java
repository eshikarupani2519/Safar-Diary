package hackathon.augenblick.TravelPlanner.controller;

import hackathon.augenblick.TravelPlanner.service.SplitwiseService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
public class SplitwiseController {

    @Autowired
    SplitwiseService service;

    @GetMapping("/api/trips/{tripId}/settlements")
    public ResponseEntity<?> settlements(@PathVariable int tripId){

        return ResponseEntity.ok(service.calculateSettlement(tripId));

    }
}