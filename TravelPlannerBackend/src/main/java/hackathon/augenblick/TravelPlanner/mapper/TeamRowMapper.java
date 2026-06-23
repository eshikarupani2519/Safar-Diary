package hackathon.augenblick.TravelPlanner.mapper;

import hackathon.augenblick.TravelPlanner.model.Team;
import org.springframework.jdbc.core.RowMapper;

import java.sql.ResultSet;
import java.sql.SQLException;

public class TeamRowMapper implements RowMapper<Team> {

    @Override
    public Team mapRow(ResultSet rs, int rowNum) throws SQLException {

        Team team = new Team();

        team.setId(rs.getInt("id"));
        team.setTeamName(rs.getString("team_name"));
        team.setActiveYn(rs.getBoolean("active_yn"));

        return team;
    }
}