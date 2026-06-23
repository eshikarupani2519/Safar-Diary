package hackathon.augenblick.TravelPlanner.controller;

import hackathon.augenblick.TravelPlanner.model.User;
import hackathon.augenblick.TravelPlanner.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
public class AuthInfoController {

    @Autowired
    private UserRepository userRepository;

    @GetMapping("/api/auth/me")
    public Map<String, Object> getCurrentUser(Authentication auth) {

        User user = userRepository.findByEmail(auth.getName());

        return Map.of(
                "id", user.getId(),
                "name", user.getName(),
                "email", user.getEmail(),
                "phone", user.getPhone()
        );
    }
}