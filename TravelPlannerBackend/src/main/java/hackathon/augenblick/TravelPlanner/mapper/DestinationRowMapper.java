package hackathon.augenblick.TravelPlanner.mapper;

import hackathon.augenblick.TravelPlanner.model.Destination;
import org.springframework.jdbc.core.RowMapper;

import java.sql.ResultSet;
import java.sql.SQLException;

public class DestinationRowMapper implements RowMapper<Destination> {

    @Override
    public Destination mapRow(ResultSet rs, int rowNum) throws SQLException {

        Destination destination = new Destination();

        destination.setId(rs.getLong("id"));
        destination.setTripId(rs.getLong("trip_id"));
        destination.setName(rs.getString("name"));
        destination.setType(rs.getString("type"));
        destination.setLocation(rs.getString("location"));
        destination.setEstimatedCost(rs.getDouble("estimated_cost"));
        destination.setNotes(rs.getString("notes"));
        destination.setHotel(rs.getString("hotel"));

        return destination;
    }
}