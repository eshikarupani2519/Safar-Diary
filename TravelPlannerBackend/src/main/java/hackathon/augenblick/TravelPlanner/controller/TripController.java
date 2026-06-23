package hackathon.augenblick.TravelPlanner.controller;

import hackathon.augenblick.TravelPlanner.model.Trip;
import hackathon.augenblick.TravelPlanner.service.TripService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/trips")
public class TripController {

    @Autowired
    TripService tripService;

    @PostMapping
    public ResponseEntity<Map<String,String>> create(@RequestBody Trip trip, Authentication auth){
        try{
            tripService.create(trip,auth.getName());
            return ResponseEntity.ok().body(Map.of("body","Inserted successfully"));
        }
        catch(Exception e){
            return ResponseEntity.badRequest().body(Map.of("body",e.getMessage()));
        }
    }

    @GetMapping
    public ResponseEntity<Map<String,Object>> get(Authentication auth){
        try{

            List<Trip> trips = tripService.get(auth.getName());
            System.out.println(trips);
            return ResponseEntity.ok().body(Map.of("body",trips));

        }
        catch(Exception e){
            return ResponseEntity.badRequest().body(Map.of("body",e.getMessage()));
        }
    }

    @PatchMapping("/{id}")
    public ResponseEntity<Map<String,String>> delete(@PathVariable(name="id") Long id){
        try{
            tripService.delete(id);
            return ResponseEntity.ok().body(Map.of("body","Deleted successfully"));
        }
        catch(Exception e){
            return ResponseEntity.badRequest().body(Map.of("body",e.getMessage()));
        }
    }

    @PatchMapping("/{id}/end-trip")
    public ResponseEntity<Map<String,String>> endTrip(@PathVariable(name="id") Long id){
        try{
            tripService.endTrip(id);
            return ResponseEntity.ok().body(Map.of("body","Trip ended"));
        }
        catch(Exception e){
            return ResponseEntity.badRequest().body(Map.of("body",e.getMessage()));
        }
    }
    @PutMapping("/{id}")
    public ResponseEntity<Map<String,String>> update(@PathVariable(name="id") Long id,
                                                     @RequestBody Trip trip,
                                                     Authentication auth){
        try{
            tripService.update(id,trip,auth.getName());
            return ResponseEntity.ok().body(Map.of("body","Updated successfully"));
        }
        catch(Exception e){
            return ResponseEntity.badRequest().body(Map.of("body",e.getMessage()));
        }
    }
    @GetMapping("/activeTrips")
    public ResponseEntity<Map<String,Object>> getActiveTrips(Authentication auth){
        try{

            List<Trip> trips = tripService.getActiveTrips(auth.getName());

            return ResponseEntity.ok().body(Map.of("body", trips));

        }
        catch(Exception e){
            return ResponseEntity.badRequest().body(Map.of("body", e.getMessage()));
        }
    }
}