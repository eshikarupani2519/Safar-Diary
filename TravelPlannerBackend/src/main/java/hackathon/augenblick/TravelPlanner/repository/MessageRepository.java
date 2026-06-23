package hackathon.augenblick.TravelPlanner.repository;

import hackathon.augenblick.TravelPlanner.mapper.MessageRowMapper;
import hackathon.augenblick.TravelPlanner.model.Message;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class MessageRepository {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    public void saveMessage(Message m) {

        String sql = """
                INSERT INTO messages
                (
                    trip_id,
                    user_id,
                    
                    message
                )
                VALUES
                (
                    ?,?,?
                )
                """;

        jdbcTemplate.update(
                sql,
                m.getTripId(),
                m.getUserId(),

                m.getMessage()
        );
    }

    public List<Message> getMessages(Long tripId) {

        String sql = """
                SELECT *
                FROM messages
                WHERE trip_id=?
                ORDER BY created_at ASC
                """;

        return jdbcTemplate.query(
                sql,
                new MessageRowMapper(),
                tripId
        );
    }
    public List<Message> getRecentMessages(Long tripId, int limit) {

        String sql = """
        SELECT *
        FROM messages
        WHERE trip_id = ?
        ORDER BY created_at DESC
        LIMIT ?
        """;

        return jdbcTemplate.query(
                sql,
                new MessageRowMapper(),
                tripId,
                limit
        );
    }
}