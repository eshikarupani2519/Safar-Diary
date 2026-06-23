package hackathon.augenblick.TravelPlanner.service;

import hackathon.augenblick.TravelPlanner.model.ItineraryItem;
import hackathon.augenblick.TravelPlanner.repository.ItineraryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ItineraryService {

    @Autowired
    ItineraryRepository itineraryRepository;

    public void create(ItineraryItem item){

        itineraryRepository.create(
                item.getTripId(),
                item.getDestinationId(),
                item.getDate(),
                item.getStartTime(),
                item.getEndTime(),
                item.getNotes()
        );
    }

    public List<ItineraryItem> get(Long tripId){

        return itineraryRepository.get(tripId);
    }

    public void update(Long id,ItineraryItem item){

        itineraryRepository.update(
                id,
                item.getDestinationId(),
                item.getDate(),
                item.getStartTime(),
                item.getEndTime(),
                item.getNotes()
        );
    }

    public void delete(Long id){

        itineraryRepository.delete(id);
    }
}