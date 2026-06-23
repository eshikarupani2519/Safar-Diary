package hackathon.augenblick.TravelPlanner.repository;

import hackathon.augenblick.TravelPlanner.model.Team;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.jdbc.support.KeyHolder;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Repository;

import java.sql.PreparedStatement;
import java.util.List;

@Repository
public class TeamRepository {

    @Autowired
    JdbcTemplate jdbcTemplate;
    @Autowired
    UserRepository userRepository;

    public void createTeam(String team_name,Long user_id){

        String query="INSERT INTO teams (team_name,created_by) values(?,?)";
        jdbcTemplate.update(query,team_name,user_id);

        List<Integer> length=jdbcTemplate.query("select max(id) as length from teams",(rs,rowNum)->{

            return rs.getInt(1);

        });
//        System.out.println(length);
        addMember(user_id,length.get(0));

    }


    public void addMember(Long user_id,int team_id){

        String query="INSERT INTO user_teams(user_id,team_id) values(?,?)";

        jdbcTemplate.update(query,user_id,team_id);
    }
    public void removeMember(Long user_id,Long team_id){
        String query="DELETE FROM user_teams where team_id=? and user_id=?";
        jdbcTemplate.update(query,team_id,user_id);
    }
    public List<Integer> getMembers(int team_id){

        String query="select user_id from user_teams where team_id=?";

        return jdbcTemplate.query(query,(rs,rowNum)->{

            return rs.getInt("user_id");

        },team_id);

    }
    public List<Team> getTeams(Long id){

        String query="select teams.id,teams.team_name,teams.active_yn from teams join user_teams on teams.id=user_teams.team_id where teams.active_yn=1 and user_id=?";

        return jdbcTemplate.query(query,(rs,rowNum)->{

            Team team=new Team();

            team.setId(rs.getInt("id"));
            team.setTeamName(rs.getString("team_name"));
            team.setActiveYn(rs.getBoolean("active_yn"));

            return team;

        },id);
    }
    public void updateTeam(int id,String teamName){

        jdbcTemplate.update(
                "update teams set team_name=? where id=?",
                teamName,id
        );

    }
    public void deleteTeam(int id){

        jdbcTemplate.update(
                "update teams set active_yn=false where id=?",
                id
        );

    }
}