package hackathon.augenblick.TravelPlanner.repository;

import hackathon.augenblick.TravelPlanner.mapper.TripRowMapper;
import hackathon.augenblick.TravelPlanner.model.Trip;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public class TripRepository {

    @Autowired
    JdbcTemplate jdbcTemplate;
    public void deactivateExpiredTrips(){
        jdbcTemplate.update(
                "UPDATE trips\n" +
                        "SET active_yn = 0\n" +
                        "WHERE active_yn = 1\n" +
                        "  AND end_date < CURRENT_DATE"

        );

    }
    public void create(String title,String description,LocalDate startDate,LocalDate endDate,Double totalBudget,Long teamId,Long ownerId){

        jdbcTemplate.update(
                "insert into trips(title,description,start_date,end_date,total_budget,team_id,created_by) values (?,?,?,?,?,?,?)",
                title,description,startDate,endDate,totalBudget,teamId,ownerId
        );

    }

    public List<Trip> get(Long ownerId){

        return jdbcTemplate.query(
                "SELECT \n" +
                        "    *\n" +
                        "FROM\n" +
                        "    trips\n" +
                        "        JOIN\n" +
                        "    teams ON trips.team_id = teams.id\n" +
                        "        JOIN\n" +
                        "    user_teams ON teams.id = user_teams.team_id\n" +
                        "WHERE\n" +
                        "     user_teams.user_id = ?\n" +
                        "     AND \n" +
                        "    is_delete = 0;",
                new TripRowMapper(),
                ownerId
        );

    }

    public void delete(Long id){

        jdbcTemplate.update(
                "update trips set is_delete=1 where id=?",
                id
        );

    }

    public void endTrip(Long id){

        jdbcTemplate.update(
                "update trips set active_yn=0 where id=?",
                id
        );

    }
    public void update(Long id,
                       String title,
                       String description,
                       LocalDate startDate,
                       LocalDate endDate,
                       Double totalBudget,
                       Long teamId,
                       Long createdBy){

        jdbcTemplate.update(
                "update trips set title=?,description=?,start_date=?,end_date=?,total_budget=?,team_id=? where id=? and created_by=?",
                title,
                description,
                startDate,
                endDate,
                totalBudget,
                teamId,
                id,
                createdBy
        );


    }
    public List<Trip> getActiveTrips(Long ownerId){

        return jdbcTemplate.query(
                """
    SELECT *
    FROM trips
    JOIN teams
        ON trips.team_id = teams.id
    JOIN user_teams
        ON teams.id = user_teams.team_id
    WHERE user_teams.user_id = ?
      AND trips.is_delete = 0
      AND trips.active_yn = 1
    """,
                new TripRowMapper(),
                ownerId
        );

    }
}