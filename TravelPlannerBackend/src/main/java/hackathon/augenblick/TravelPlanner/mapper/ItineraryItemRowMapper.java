package hackathon.augenblick.TravelPlanner.mapper;

import hackathon.augenblick.TravelPlanner.model.ItineraryItem;
import org.springframework.jdbc.core.RowMapper;

import java.sql.ResultSet;
import java.sql.SQLException;

public class ItineraryItemRowMapper implements RowMapper<ItineraryItem> {

    @Override
    public ItineraryItem mapRow(ResultSet rs, int rowNum) throws SQLException {

        ItineraryItem item = new ItineraryItem();

        item.setId(rs.getLong("id"));
        item.setTripId(rs.getLong("trip_id"));
        item.setDestinationId(rs.getLong("destination_id"));
        item.setDate(rs.getDate("date").toLocalDate());
        item.setStartTime(rs.getTime("start_time").toLocalTime());
        item.setEndTime(rs.getTime("end_time").toLocalTime());
        item.setNotes(rs.getString("notes"));

        return item;
    }
}