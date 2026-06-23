package hackathon.augenblick.TravelPlanner.controller;

import hackathon.augenblick.TravelPlanner.model.Team;
import hackathon.augenblick.TravelPlanner.model.User;
import hackathon.augenblick.TravelPlanner.repository.UserRepository;
import hackathon.augenblick.TravelPlanner.service.TeamService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;


import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/teams")
public class TeamController {

    @Autowired
    TeamService teamService;
    @Autowired
    UserRepository userRepository;


    @PostMapping
    public ResponseEntity<Map<String,String>> createTeam(@RequestBody Team team,Authentication auth){

        try{

            teamService.createTeam(team,auth);

            return ResponseEntity
                    .status(HttpStatus.CREATED)
                    .body(Map.of("body","team created successfully"));

        }
        catch(Exception e){

            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("body",e.getMessage()));

        }

    }

    @GetMapping("/{id}/members")
    public ResponseEntity<Map<String,Object>> getMembers(@PathVariable("id") int teamId){

        List<User> members = teamService.getMembers(teamId);

        return ResponseEntity.ok().body(Map.of("body",members));

    }


//    @PostMapping("/add-member")
//    public ResponseEntity<Map<String,String>> addMember(@RequestBody Team team){
//
//        try{
//
//            teamService.addMember(team);
//
//            return ResponseEntity
//                    .status(HttpStatus.CREATED)
//                    .body(Map.of("body","member added successfully"));
//
//        }
//        catch(Exception e){
//
//            return ResponseEntity
//                    .status(HttpStatus.BAD_REQUEST)
//                    .body(Map.of("body","error adding member"));
//
//        }
//
//    }


    @GetMapping
    public ResponseEntity<Map<String,?>> getTeams(Authentication auth){
        try {
            List<Team> teams = teamService.getTeams(auth.getName());

            return ResponseEntity.ok().body(Map.of("body",teams));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("body",e.getMessage()));
        }

    }
    @PutMapping("/{id}")
    public ResponseEntity<Map<String,String>> updateTeam(@PathVariable(name = "id") int id,
                                                     @RequestBody Team team){

        try{

            teamService.updateTeam(id,team);

            return ResponseEntity.ok().body(Map.of("body","team updated"));

        }catch(Exception e){

            return ResponseEntity.badRequest().body(Map.of("body",e.getMessage()));
        }
    }
    @PatchMapping ("/{id}")
    public ResponseEntity<Map<String,String>> deleteTeam(@PathVariable int id){

        try{

            teamService.deleteTeam(id);

            return ResponseEntity.ok().body(Map.of("body","team deleted"));

        }catch(Exception e){

            return ResponseEntity.badRequest().body(Map.of("body",e.getMessage()));
        }
    }
    @PostMapping("/{teamId}/members")
    public ResponseEntity<Map<String,String>> addMember(@PathVariable int teamId,
                                                        @RequestBody Map<String,String> body){

        try{

            teamService.addMemberByEmail(teamId,body.get("email"));

            return ResponseEntity.ok().body(Map.of("body","member added"));

        }catch(Exception e){

            return ResponseEntity.badRequest().body(Map.of("body",e.getMessage()));
        }
    }
    @DeleteMapping("/{team_id}/{user_id}")
    public ResponseEntity<Map<String,String>> removeMember(@PathVariable(name = "team_id") Long team_id,@PathVariable(name = "user_id") Long user_id){

        try{

            teamService.removeMember(user_id,team_id);

            return ResponseEntity.ok().body(Map.of("body","user removed"));

        }catch(Exception e){

            return ResponseEntity.badRequest().body(Map.of("body",e.getMessage()));
        }
    }
}