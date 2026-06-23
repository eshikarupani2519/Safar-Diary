package hackathon.augenblick.TravelPlanner.controller;


import hackathon.augenblick.TravelPlanner.service.DashboardService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
public class DashboardController {
    @Autowired
    DashboardService dashboardService;
    @GetMapping("/getDashboard")
    public ResponseEntity<Map<String,Object>>  getDashboard(Authentication auth){
        try{
            System.out.println("email:"+auth.getName());
           Map<String,Object> ans=dashboardService.getDashboard(auth.getName());
           return ResponseEntity.ok().body(Map.of("body",ans));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("body",e.getMessage()));
        }
    }
}
