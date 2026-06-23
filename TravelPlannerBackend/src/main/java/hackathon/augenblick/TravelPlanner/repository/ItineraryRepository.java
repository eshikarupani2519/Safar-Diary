package hackathon.augenblick.TravelPlanner.repository;

import hackathon.augenblick.TravelPlanner.mapper.ItineraryItemRowMapper;
import hackathon.augenblick.TravelPlanner.model.ItineraryItem;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

@Repository
public class ItineraryRepository {

    @Autowired
    JdbcTemplate jdbcTemplate;

    public void create(Long tripId,Long destinationId, LocalDate date,
                       LocalTime startTime,LocalTime endTime,String notes){

        jdbcTemplate.update(
                "insert into itinerary_items(trip_id,destination_id,date,start_time,end_time,notes) values (?,?,?,?,?,?)",
                tripId,destinationId,date,startTime,endTime,notes
        );
    }

    public List<ItineraryItem> get(Long tripId){

        return jdbcTemplate.query(
                "select * from itinerary_items where trip_id=? order by date",
                new ItineraryItemRowMapper(),
                tripId
        );
    }

    public void update(Long id,Long destinationId,LocalDate date,
                       LocalTime startTime,LocalTime endTime,String notes){

        jdbcTemplate.update(
                "update itinerary_items set destination_id=?,date=?,start_time=?,end_time=?,notes=? where id=?",
                destinationId,date,startTime,endTime,notes,id
        );
    }

    public void delete(Long id){

        jdbcTemplate.update(
                "delete from itinerary_items where id=?",
                id
        );
    }
}