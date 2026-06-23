package hackathon.augenblick.TravelPlanner.repository;

import hackathon.augenblick.TravelPlanner.mapper.DestinationRowMapper;
import hackathon.augenblick.TravelPlanner.model.Destination;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class DestinationRepository {

    @Autowired
    JdbcTemplate jdbcTemplate;

    public void create(Long tripId,String name,String type,String location,
                       Double estimatedCost,String notes,String hotel){

        jdbcTemplate.update(
                "insert into destinations(trip_id,name,type,location,estimated_cost,notes,hotel) values (?,?,?,?,?,?,?)",
                tripId,name,type,location,estimatedCost,notes,hotel
        );
    }

    public List<Destination> get(Long tripId){

        return jdbcTemplate.query(
                "select * from destinations where trip_id=?",
                new DestinationRowMapper(),
                tripId
        );
    }

    public void update(Long id,String name,String type,String location,
                       Double estimatedCost,String notes,String hotel){

        jdbcTemplate.update(
                "update destinations set name=?,type=?,location=?,estimated_cost=?,notes=?,hotel=? where id=?",
                name,type,location,estimatedCost,notes,hotel,id
        );
    }

    public void delete(Long id){

        jdbcTemplate.update(
                "delete from destinations where id=?",
                id
        );
    }
}