package hackathon.augenblick.TravelPlanner.service;

import hackathon.augenblick.TravelPlanner.model.User;
import hackathon.augenblick.TravelPlanner.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public void register(User user){

        User existing=userRepository.findByEmail(user.getEmail());

        if(existing!=null){
            throw new RuntimeException("Email already exists");
        }

        String hashed=passwordEncoder.encode(user.getPassword());
        user.setPassword(hashed);

        userRepository.add(user.getName(),user.getEmail(),user.getPassword(),user.getPhone());
        System.out.println(user.getName()+" "+user.getEmail()+" "+user.getPassword()+" "+user.getPhone());

    }
}