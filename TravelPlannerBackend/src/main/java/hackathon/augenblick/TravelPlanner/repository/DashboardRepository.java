package hackathon.augenblick.TravelPlanner.repository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Repository
public class DashboardRepository {

    @Autowired
    JdbcTemplate jdbcTemplate;
    @Autowired
    ExpenseRepository expenseRepository;
    public Map<String, Object> getDashboard(Long id){

        Map<String, Object> dashboard = new HashMap<>();

        // Active Trips
        Integer activeTrips = jdbcTemplate.queryForObject(
                "SELECT COUNT(DISTINCT t.id) " +
                        "FROM trips t " +
                        "JOIN user_teams ut ON t.team_id = ut.team_id " +
                        "WHERE ut.user_id = ? " +
                        "AND t.active_yn = 1 " +
                        "AND t.is_delete = 0",
                Integer.class,
                id
        );

        dashboard.put("active_trips", activeTrips);


        // Teams count
        Integer teams = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM user_teams WHERE user_id = ?",
                Integer.class,
                id
        );

        dashboard.put("teams", teams);


        // Recent Trips (multiple rows → queryForList)
        List<Map<String,Object>> recentTrips = jdbcTemplate.queryForList(
                "SELECT t.title, t.start_date, t.end_date " +
                        "FROM trips t " +
                        "JOIN user_teams ut ON t.team_id = ut.team_id " +
                        "WHERE ut.user_id = ? " +
                        "AND t.is_delete = FALSE and t.active_yn=0 " +

                        "ORDER BY t.start_date DESC " +
                        "LIMIT 3",
                id
        );

        dashboard.put("recent_trips", recentTrips);


        // Remaining Budget

        Double remainingBudget = jdbcTemplate.queryForObject(
                "SELECT COALESCE(SUM(t.total_budget),0) " +
                        "FROM trips t " +
                        "JOIN user_teams ut ON t.team_id = ut.team_id " +
                        "WHERE ut.user_id = ? " +
                        "AND t.is_delete = FALSE and t.active_yn=1",
                Double.class,
                id
        );

        dashboard.put("remaining_budget", remainingBudget);


        // Trip Progress (multiple rows)
        List<Map<String,Object>> tripProgress = jdbcTemplate.queryForList(
                "SELECT i.date, d.name, i.notes " +
                        "FROM itinerary_items i " +
                        "JOIN destinations d ON i.destination_id = d.id " +
                        "JOIN trips t ON i.trip_id = t.id " +
                        "JOIN user_teams ut ON t.team_id = ut.team_id " +
                        "WHERE ut.user_id = ? and t.active_yn=1 " +
                        "ORDER BY i.date, i.start_time " +
                        "LIMIT 5",
                id
        );

        dashboard.put("trip_progress", tripProgress);

        return dashboard;
    }
}