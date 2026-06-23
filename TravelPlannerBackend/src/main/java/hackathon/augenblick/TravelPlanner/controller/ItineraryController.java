package hackathon.augenblick.TravelPlanner.controller;

import hackathon.augenblick.TravelPlanner.model.ItineraryItem;
import hackathon.augenblick.TravelPlanner.service.ItineraryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/itinerary")
public class ItineraryController {

    @Autowired
    ItineraryService itineraryService;

    @PostMapping("/{tripId}/{destId}")
    public ResponseEntity<Map<String,String>> create(@PathVariable(name = "tripId") Long tripId,
                                                     @PathVariable(name = "destId") Long destId,
                                                     @RequestBody ItineraryItem item){

        try{

            item.setTripId(tripId);
            item.setDestinationId(destId);
            itineraryService.create(item);

            return ResponseEntity.ok().body(Map.of("body","Inserted successfully"));

        }catch(Exception e){

            return ResponseEntity.badRequest().body(Map.of("body",e.getMessage()));
        }
    }

    @GetMapping("/{tripId}/{destId}")
    public ResponseEntity<Map<String,Object>> get(@PathVariable(name = "tripId") Long tripId,
                                                  @PathVariable(name = "destId") Long destId){

        try{

            List<ItineraryItem> list = itineraryService.get(tripId);

            return ResponseEntity.ok().body(Map.of("body",list));

        }catch(Exception e){

            return ResponseEntity.badRequest().body(Map.of("body",e.getMessage()));
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<Map<String,String>> update(@PathVariable Long id,
                                                     @RequestBody ItineraryItem item){

        try{

            itineraryService.update(id,item);

            return ResponseEntity.ok().body(Map.of("body","Updated successfully"));

        }catch(Exception e){

            return ResponseEntity.badRequest().body(Map.of("body",e.getMessage()));
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String,String>> delete(@PathVariable Long id){

        try{

            itineraryService.delete(id);

            return ResponseEntity.ok().body(Map.of("body","Deleted successfully"));

        }catch(Exception e){

            return ResponseEntity.badRequest().body(Map.of("body",e.getMessage()));
        }
    }
}