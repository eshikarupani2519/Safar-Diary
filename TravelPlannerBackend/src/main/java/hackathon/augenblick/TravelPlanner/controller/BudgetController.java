package hackathon.augenblick.TravelPlanner.controller;

import hackathon.augenblick.TravelPlanner.model.BalanceResponse;
import hackathon.augenblick.TravelPlanner.model.Expense;
import hackathon.augenblick.TravelPlanner.service.BudgetService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
public class BudgetController {

    @Autowired
     BudgetService service;

    @PostMapping("/api/expenses/{tripId}/{destId}")
    public ResponseEntity<Map<String,String>> add(@PathVariable(name = "tripId") Long tripId,
                                      @PathVariable(name = "destId") Long destId
                                        ,@RequestBody Expense e){

        e.setTripId(tripId);
        e.setDestinationId(destId);
        service.addExpense(e);

        return ResponseEntity.ok().body(Map.of("body","Expense Added"));
    }

    @GetMapping("/api/expenses/{tripId}")
    public ResponseEntity<Map<String,?>> get(@PathVariable(name = "tripId") int tripId){
        try {
            System.out.println("controller pe aaya");
            List<Expense> expenses=service.getExpenses(tripId);
            System.out.println(expenses);
            return ResponseEntity.ok().body(Map.of("body",expenses ));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("body",e.getMessage()));
        }
    }

    @PutMapping("/api/expenses/{id}")
    public ResponseEntity<Map<String,?>> update(@PathVariable int id,@RequestBody Expense e){

        try {
            e.setId(id);
            service.updateExpense(e);
            return ResponseEntity.ok().body(Map.of("body", "Updated successfully"));
        } catch (Exception ex) {
            return ResponseEntity.badRequest().body(Map.of("body",ex.getMessage()));
        }
    }

    @DeleteMapping("/api/expenses/{id}")
    public ResponseEntity<Map<String,String>> delete(@PathVariable int id){

        service.deleteExpense(id);

        return ResponseEntity.ok().body(Map.of("body","Expense Deleted"));
    }
//    SPLITWISE FEATURE
@GetMapping("/api/trips/{tripId}/balances")
public ResponseEntity<Map<String, ?>> getBalances(
        @PathVariable Long tripId
) {

    try {

        BalanceResponse response =
                service.getBalances(tripId);

        return ResponseEntity.ok(
                Map.of(
                        "body",
                        response
                )
        );

    }
    catch (Exception e) {

        return ResponseEntity.badRequest()
                .body(
                        Map.of(
                                "body",
                                e.getMessage()
                        )
                );
    }
}
}
