package hackathon.augenblick.TravelPlanner.mapper;

import hackathon.augenblick.TravelPlanner.model.Message;
import org.springframework.jdbc.core.RowMapper;

import java.sql.ResultSet;
import java.sql.SQLException;

public class MessageRowMapper implements RowMapper<Message> {

    @Override
    public Message mapRow(ResultSet rs, int rowNum) throws SQLException {

        Message message = new Message();

        message.setId(rs.getInt("id"));
        message.setTripId(rs.getLong("trip_id"));
        message.setUserId(rs.getLong("user_id"));

        message.setMessage(rs.getString("message"));
        message.setCreatedAt(rs.getTimestamp("created_at").toLocalDateTime());

        return message;
    }
}