package hackathon.augenblick.TravelPlanner.repository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Map;

@Repository
public class SplitwiseRepository {

    @Autowired
    JdbcTemplate jdbcTemplate;

    public double getTotalExpense(int tripId){

        String sql="SELECT IFNULL(SUM(amount),0) FROM expenses WHERE trip_id=?";

        return jdbcTemplate.queryForObject(sql,Double.class,tripId);
    }

    public List<Map<String,Object>> getUserPayments(int tripId){

        String sql="""
    SELECT paid_by_user_id AS user_id,
    IFNULL(SUM(amount),0) AS paid
    FROM expenses
    WHERE trip_id=?
    GROUP BY paid_by_user_id
    """;

        return jdbcTemplate.queryForList(sql,tripId);
    }

    public int getTeamMembersCount(int tripId){

        String sql="""
        SELECT COUNT(ut.user_id)
        FROM user_teams ut
        JOIN trips t ON ut.team_id=t.team_id
        WHERE t.id=?
        """;

        return jdbcTemplate.queryForObject(sql,Integer.class,tripId);
    }
}