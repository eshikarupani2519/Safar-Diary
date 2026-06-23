package hackathon.augenblick.TravelPlanner.service;

import hackathon.augenblick.TravelPlanner.model.BalanceResponse;
import hackathon.augenblick.TravelPlanner.model.Expense;
import hackathon.augenblick.TravelPlanner.model.Settlement;
import hackathon.augenblick.TravelPlanner.model.UserBalance;
import hackathon.augenblick.TravelPlanner.repository.ExpenseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class BudgetService {

    @Autowired
     ExpenseRepository repository;

    public void addExpense(Expense expense){

        repository.addExpense(expense);

    }

    public List<Expense> getExpenses(int tripId){
        List<Expense> expenses=repository.getExpenses(tripId);
        System.out.println(expenses);
        return expenses;

    }

    public void updateExpense(Expense expense){

        repository.updateExpense(expense);

    }

    public void deleteExpense(int id){

        repository.deleteExpense(id);

    }

//    SPLITWISE FEATURE
public BalanceResponse getBalances(Long tripId) {

    Long teamId = repository.getTeamIdByTrip(tripId);

    if (teamId == null) {
        throw new RuntimeException("Trip not found");
    }

    List<Long> members =
            repository.getTeamMembers(teamId);

    if (members.isEmpty()) {
        throw new RuntimeException("No team members found");
    }

    List<Expense> expenses =
            repository.getTripExpenses(tripId);

    Map<Long, UserBalance> balanceMap =
            new HashMap<>();

    for (Long member : members) {

        balanceMap.put(
                member,
                new UserBalance(
                        member,
                        0,
                        0,
                        0
                )
        );
    }

    for (Expense expense : expenses) {

        double share =
                expense.getAmount() / members.size();

        Long payer =
                expense.getPaidByUserId();

        UserBalance payerBalance =
                balanceMap.get(payer);

        if (payerBalance == null) {
            continue;
        }

        payerBalance.setPaid(
                payerBalance.getPaid()
                        + expense.getAmount()
        );

        for (Long member : members) {

            UserBalance ub =
                    balanceMap.get(member);

            ub.setShare(
                    ub.getShare()
                            + share
            );
        }
    }

    List<UserBalance> balances =
            new ArrayList<>(balanceMap.values());

    for (UserBalance ub : balances) {

        ub.setBalance(
                ub.getPaid()
                        - ub.getShare()
        );
    }

    List<Settlement> settlements =
            generateSettlements(balances);

    return new BalanceResponse(
            balances,
            settlements
    );
}

    private List<Settlement> generateSettlements(
            List<UserBalance> balances
    ) {

        List<Settlement> settlements =
                new ArrayList<>();

        Queue<UserBalance> creditors =
                new LinkedList<>();

        Queue<UserBalance> debtors =
                new LinkedList<>();

        for (UserBalance balance : balances) {

            if (balance.getBalance() > 0.01) {
                creditors.offer(balance);
            }
            else if (balance.getBalance() < -0.01) {
                debtors.offer(balance);
            }
        }

        while (!creditors.isEmpty()
                && !debtors.isEmpty()) {

            UserBalance creditor =
                    creditors.poll();

            UserBalance debtor =
                    debtors.poll();

            double receive =
                    creditor.getBalance();

            double pay =
                    -debtor.getBalance();

            double amount =
                    Math.min(receive, pay);

            settlements.add(
                    new Settlement(
                            debtor.getUserId(),
                            creditor.getUserId(),
                            Math.round(amount * 100.0) / 100.0
                    )
            );

            creditor.setBalance(
                    creditor.getBalance()
                            - amount
            );

            debtor.setBalance(
                    debtor.getBalance()
                            + amount
            );

            if (creditor.getBalance() > 0.01) {
                creditors.offer(creditor);
            }

            if (debtor.getBalance() < -0.01) {
                debtors.offer(debtor);
            }
        }

        return settlements;
    }
}