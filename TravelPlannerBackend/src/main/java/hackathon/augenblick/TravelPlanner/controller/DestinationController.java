package hackathon.augenblick.TravelPlanner.controller;

import hackathon.augenblick.TravelPlanner.model.Destination;
import hackathon.augenblick.TravelPlanner.service.DestinationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/destinations")
public class DestinationController {

    @Autowired
    DestinationService destinationService;

    @PostMapping("/{tripId}")
    public ResponseEntity<Map<String,String>> create(@PathVariable Long tripId,
                                                     @RequestBody Destination destination){

        try{

            destination.setTripId(tripId);

            destinationService.create(destination);

            return ResponseEntity.ok().body(Map.of("body","Inserted successfully"));

        }catch(Exception e){

            return ResponseEntity.badRequest().body(Map.of("body",e.getMessage()));
        }
    }

    @GetMapping("/{tripId}")
    public ResponseEntity<Map<String,Object>> get(@PathVariable Long tripId){

        try{

            List<Destination> list = destinationService.get(tripId);

            return ResponseEntity.ok().body(Map.of("body",list));

        }catch(Exception e){

            return ResponseEntity.badRequest().body(Map.of("body",e.getMessage()));
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<Map<String,String>> update(@PathVariable Long id,
                                                     @RequestBody Destination destination){

        try{

            destinationService.update(id,destination);

            return ResponseEntity.ok().body(Map.of("body","Updated successfully"));

        }catch(Exception e){

            return ResponseEntity.badRequest().body(Map.of("body",e.getMessage()));
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String,String>> delete(@PathVariable Long id){

        try{

            destinationService.delete(id);

            return ResponseEntity.ok().body(Map.of("body","Deleted successfully"));

        }catch(Exception e){

            return ResponseEntity.badRequest().body(Map.of("body",e.getMessage()));
        }
    }
}