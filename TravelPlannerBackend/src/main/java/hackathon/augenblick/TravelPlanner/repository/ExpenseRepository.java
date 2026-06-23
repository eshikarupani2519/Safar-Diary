package hackathon.augenblick.TravelPlanner.repository;

import hackathon.augenblick.TravelPlanner.mapper.ExpenseRowMapper;
import hackathon.augenblick.TravelPlanner.model.Expense;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class ExpenseRepository {

    @Autowired
    JdbcTemplate jdbcTemplate;

    public void addExpense(Expense e){
        String sql="""
        INSERT INTO expenses(trip_id,destination_id,title,notes,paid_by_user_id,amount,date,time)
        VALUES (?,?,?,?,?,?,?,?)
        """;

        jdbcTemplate.update(sql,
                e.getTripId(),
                e.getDestinationId(),
                e.getTitle(),
                e.getNotes(),
                e.getPaidByUserId(),
        e.getAmount(),e.getDate(),e.getTime());
    }

    public List<Expense> getExpenses(int tripId){

        String sql="SELECT * FROM expenses WHERE trip_id=?";
        List<Expense> expenses=jdbcTemplate.query(sql,new ExpenseRowMapper(),tripId);
        System.out.println(expenses);
        return expenses;
    }

    public void updateExpense(Expense e){

        String sql="""
        UPDATE expenses
        SET title=?,notes=?,paid_by_user_id=?,amount=?
        WHERE id=?
        """;

        jdbcTemplate.update(sql,
                e.getTitle(),
                e.getNotes(),
                e.getPaidByUserId(),
                e.getAmount(),
                e.getId());
    }

    public void deleteExpense(int id){

        String sql="DELETE FROM expenses WHERE id=?";

        jdbcTemplate.update(sql,id);
    }

//    SPLITWISE FEATURE
public Long getTeamIdByTrip(Long tripId) {

    String sql = """
                SELECT team_id
                FROM trips
                WHERE id=?
                """;

    return jdbcTemplate.queryForObject(
            sql,
            Long.class,
            tripId
    );
}

    public List<Long> getTeamMembers(Long teamId) {

        String sql = """
                SELECT user_id
                FROM user_teams
                WHERE team_id=?
                """;

        return jdbcTemplate.queryForList(
                sql,
                Long.class,
                teamId
        );
    }

    public List<Expense> getTripExpenses(Long tripId) {

        String sql = """
                SELECT *
                FROM expenses
                WHERE trip_id=?
                """;

        return jdbcTemplate.query(
                sql,
                new ExpenseRowMapper(),
                tripId
        );
    }
}