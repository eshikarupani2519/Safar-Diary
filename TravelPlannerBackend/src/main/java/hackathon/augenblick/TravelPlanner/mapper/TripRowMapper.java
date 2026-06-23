package hackathon.augenblick.TravelPlanner.mapper;

import hackathon.augenblick.TravelPlanner.model.Trip;
import org.springframework.jdbc.core.RowMapper;

import java.sql.ResultSet;
import java.sql.SQLException;

public class TripRowMapper implements RowMapper<Trip> {

    @Override
    public Trip mapRow(ResultSet rs, int rowNum) throws SQLException {

        Trip trip = new Trip();

        trip.setId(rs.getLong("id"));
        trip.setTitle(rs.getString("title"));
        trip.setDescription(rs.getString("description"));

        trip.setStartDate(rs.getDate("start_date").toLocalDate());
        trip.setEndDate(rs.getDate("end_date").toLocalDate());

        trip.setTotalBudget(rs.getDouble("total_budget"));

        trip.setActiveYn(rs.getBoolean("active_yn"));
        trip.setIsDelete(rs.getBoolean("is_delete"));

        trip.setTeamId(rs.getLong("team_id"));
        trip.setCreatedBy(rs.getLong("created_by"));

        return trip;
    }
}