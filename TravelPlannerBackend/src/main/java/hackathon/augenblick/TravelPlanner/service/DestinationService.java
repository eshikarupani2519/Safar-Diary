package hackathon.augenblick.TravelPlanner.service;

import hackathon.augenblick.TravelPlanner.model.Destination;
import hackathon.augenblick.TravelPlanner.repository.DestinationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DestinationService {

    @Autowired
    DestinationRepository destinationRepository;

    public void create(Destination destination){

        destinationRepository.create(
                destination.getTripId(),
                destination.getName(),
                destination.getType(),
                destination.getLocation(),
                destination.getEstimatedCost(),
                destination.getNotes(),
                destination.getHotel()
        );
    }

    public List<Destination> get(Long tripId){

        return destinationRepository.get(tripId);
    }

    public void update(Long id,Destination destination){

        destinationRepository.update(
                id,
                destination.getName(),
                destination.getType(),
                destination.getLocation(),
                destination.getEstimatedCost(),
                destination.getNotes(),
                destination.getHotel()
        );
    }

    public void delete(Long id){

        destinationRepository.delete(id);
    }
}