package hackathon.augenblick.TravelPlanner.service;

import hackathon.augenblick.TravelPlanner.repository.DashboardRepository;
import hackathon.augenblick.TravelPlanner.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
public class DashboardService {
    @Autowired
    DashboardRepository dashboardRepository;
    @Autowired
    UserRepository userRepository;
    public Map<String,Object> getDashboard(String email){
        Long id=userRepository.findByEmail(email).getId();
        System.out.println("id:"+id);
        return dashboardRepository.getDashboard(id);
    }
}
