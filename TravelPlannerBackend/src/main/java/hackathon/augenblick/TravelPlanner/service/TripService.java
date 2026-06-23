package hackathon.augenblick.TravelPlanner.service;

import hackathon.augenblick.TravelPlanner.model.Trip;
import hackathon.augenblick.TravelPlanner.repository.TripRepository;
import hackathon.augenblick.TravelPlanner.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class TripService {

    @Autowired
    TripRepository tripRepository;

    @Autowired
    UserRepository userRepository;
    @Scheduled(cron = "0 0 0 * * *") // every day at midnight
    public void deactivateExpiredTrips() {
        tripRepository.deactivateExpiredTrips();
    }
    public void create(Trip trip,String email){

        Long user_id = userRepository.findByEmail(email).getId();

        String title = trip.getTitle();
        String description = trip.getDescription();
        LocalDate startDate = trip.getStartDate();
        LocalDate endDate = trip.getEndDate();
        Double totalBudget = trip.getTotalBudget();
        Long teamId = trip.getTeamId();

        tripRepository.create(title,description,startDate,endDate,totalBudget,teamId,user_id);
    }

    public List<Trip> get(String email){

        Long user_id = userRepository.findByEmail(email).getId();

        return tripRepository.get(user_id);
    }

    public void delete(Long id){



        tripRepository.delete(id);
    }

    public void endTrip(Long id){

        tripRepository.endTrip(id);
    }
    public void update(Long id,Trip trip,String email){

        Long user_id = userRepository.findByEmail(email).getId();

        String title = trip.getTitle();
        String description = trip.getDescription();
        LocalDate startDate = trip.getStartDate();
        LocalDate endDate = trip.getEndDate();
        Double totalBudget = trip.getTotalBudget();
        Long teamId = trip.getTeamId();

        tripRepository.update(id,title,description,startDate,endDate,totalBudget,teamId,user_id);
    }
    public List<Trip> getActiveTrips(String email){

        Long userId = userRepository.findByEmail(email).getId(); // confirm you have this

        return tripRepository.getActiveTrips(userId);
    }
}