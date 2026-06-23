package hackathon.augenblick.TravelPlanner.mapper;

import hackathon.augenblick.TravelPlanner.model.Expense;
import org.springframework.jdbc.core.RowMapper;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.time.LocalDate;
import java.time.LocalTime;

public class ExpenseRowMapper implements RowMapper<Expense> {

    @Override
    public Expense mapRow(ResultSet rs, int rowNum) throws SQLException {

        Expense expense = new Expense();

        expense.setId(rs.getInt("id"));
        expense.setTripId(rs.getLong("trip_id"));
        expense.setDestinationId(rs.getLong("destination_id"));
        expense.setTitle(rs.getString("title"));
        expense.setNotes(rs.getString("notes"));
        expense.setPaidByUserId(rs.getLong("paid_by_user_id"));
        expense.setAmount(rs.getDouble("amount"));
        if (rs.getDate("date") != null) {
            expense.setDate(rs.getDate("date").toLocalDate());
        }

        if (rs.getTime("time") != null) {
            expense.setTime(rs.getTime("time").toLocalTime());
        }

        if (rs.getTimestamp("created_at") != null) {
            expense.setCreatedAt(
                    rs.getTimestamp("created_at").toLocalDateTime()
            );
        }
        expense.setDate(LocalDate.parse(rs.getString("date")));
        expense.setTime(LocalTime.parse(rs.getString("time")));
        expense.setCreatedAt(rs.getTimestamp("created_at").toLocalDateTime());

        return expense;
    }
}