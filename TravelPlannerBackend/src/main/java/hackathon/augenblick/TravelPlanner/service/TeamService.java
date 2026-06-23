package hackathon.augenblick.TravelPlanner.service;

import hackathon.augenblick.TravelPlanner.model.Team;
import hackathon.augenblick.TravelPlanner.model.User;
import hackathon.augenblick.TravelPlanner.repository.TeamRepository;
import hackathon.augenblick.TravelPlanner.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class TeamService {

    @Autowired
    TeamRepository teamRepository;
    @Autowired
    JdbcTemplate jdbcTemplate;
    @Autowired
    UserRepository userRepository;

    public void createTeam(Team team, Authentication auth){
        System.out.println(team.getTeamName());
        team.setUser_id(userRepository.findByEmail(auth.getName()).getId());
        teamRepository.createTeam(team.getTeamName(),team.getUser_id());
    }
    public List<User> getMembers(int teamId){
        List<User> members=new ArrayList<>();
        List<Integer> memberIds=teamRepository.getMembers(teamId);
        for(Integer i:memberIds){
            members.add(userRepository.findById(i));
        }
        return members;
    }
    public void removeMember(Long user_id,Long team_id){
        teamRepository.removeMember(user_id,team_id);
    }

//    public void addMember(Team team){
//
////        teamRepository.addMember(team.getUser_id(),team.getId());
//
//    }


    public List<Team> getTeams(String email){

        return teamRepository.getTeams(userRepository.findByEmail(email).getId());

    }
    public void updateTeam(int id,Team team){

        teamRepository.updateTeam(id,team.getTeamName());

    }
    public void deleteTeam(int id){

        teamRepository.deleteTeam(id);

    }
    public void addMemberByEmail(int teamId,String email){

        Long userId = userRepository.findByEmail(email).getId();

        if(userId==null){
            throw new RuntimeException("User not found");
        }

        teamRepository.addMember(userId,teamId);

    }
}