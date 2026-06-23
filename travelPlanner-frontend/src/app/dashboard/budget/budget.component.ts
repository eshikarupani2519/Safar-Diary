// import { Component, AfterViewInit } from '@angular/core';
// import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// import Chart from 'chart.js/auto';
// import { BudgetService } from 'src/app/services/budget.service';
// import { DestinationService } from 'src/app/services/destination.service';
// import { TripService } from 'src/app/services/trip.service';
// interface Expense {
//   id?: number;
//   title: string;
//   amount: number;
//   notes?: string;
//   paidByUserId: number;
// }
// interface UserBalance {
//   userId: number;
//   paid: number;
//   share: number;
//   balance: number;
// }

// interface Settlement {
//   fromUserId: number;
//   toUserId: number;
//   amount: number;
// }
// interface Trip {
//   id: number;
//   totalBudget: number;
// }
// @Component({
//   selector: 'app-budget',
//   templateUrl: './budget.component.html',
//   styleUrls: ['./budget.component.css']
// })
// export class BudgetComponent {

//   trips: Trip[] = [];
//   tripId = 1;
//   totalBudget = 25000;
// destinations:any[]=[];

// selectedDestinationId!: number;
// selectedTripId!: number;
//   expenses: Expense[] = [];
//   destinationId =- 1;
// balances: UserBalance[] = [];
// settlements: Settlement[] = [];
//   newExpense: Partial<Expense> = { title: '', amount: 0, paidByUserId: 1 };

//  constructor(private budgetService: BudgetService,private tripService: TripService, private destinationService: DestinationService) {}

//   ngOnInit(): void {

//   this.tripService.getTrips()
//     .subscribe({

//       next: (res) => {

//         this.trips = res.body || res;

//         if (this.trips.length > 0) {

//           this.selectedTripId = this.trips[0].id;

//           const selectedTrip =
//             this.trips.find(
//               t => t.id === this.selectedTripId
//             );

//           this.totalBudget =
//             selectedTrip?.totalBudget || 0;

//           this.loadTripData();
//           this.loadDestinations();
//           this.createUserExpenseChart();
//         }

//       },

//       error: err => console.log(err)

//     });

// }
// onTripChange() {

//   const trip =
//     this.trips.find(
//       t => t.id == this.selectedTripId
//     );

//   this.totalBudget =
//     trip?.totalBudget || 0;

//   this.loadDestinations();

// }
// loadDestinations() {

//   this.destinationService
//     .getDestinationsByTrip(
//       this.selectedTripId
//     )
//     .subscribe({

//       next: (res) => {

//         this.destinations =
//           res.body || res;

//         if (
//           this.destinations &&
//           this.destinations.length > 0
//         ) {

//           this.selectedDestinationId =
//             this.destinations[0].id;

//         }

//         this.loadTripData();

//       },

//       error: err => console.log(err)

//     });

// }
// loadTripData() {

//   this.loadExpenses();

//   this.loadBalances();

// }
// loadBalances() {

//   this.budgetService
//     .getBalances(this.selectedTripId)
//     .subscribe({

//       next: (res) => {

//         this.balances =
//           res.body.balances;

//         this.settlements =
//           res.body.settlements;

//       },

//       error: err => console.log(err)

//     });

// }
// loadExpenses() {

//   this.budgetService.getExpenses(this.tripId)
//     .subscribe({

//       next: (res) => {

//         this.expenses = res.body;
//         this.loadBalances();

//       },

//       error: err => console.log(err)

//     });

// }
//   selectTrip(id: number) {
//     this.tripId = id;
//     const trip = this.trips.find(t => t.id === id);
//     this.totalBudget = trip?.totalBudget || 0;
//     this.createUserExpenseChart();
//   }

// addExpense() {

//   if (
//     !this.newExpense.title ||
//     !this.newExpense.amount
//   ) {
//     return;
//   }

//   this.budgetService
//     .addExpense(
//       this.selectedTripId,
//       this.destinationId,
//       this.newExpense as Expense
//     )
//     .subscribe({

//       next: () => {

//         this.newExpense = {
//           title: '',
//           amount: 0,
//           paidByUserId: 1
//         };

//         this.loadTripData();

//       },

//       error: err => console.log(err)

//     });

// }
//   editExpense(index: number) {

//   const expense = this.expenses[index];

//   const title =
//     prompt('Title', expense.title);

//   const amount =
//     prompt('Amount', expense.amount.toString());

//   if (!title || !amount) {
//     return;
//   }

//   expense.title = title;
//   expense.amount = Number(amount);

//   this.budgetService.updateExpense(expense)
//     .subscribe({

//       next: () => {
//         this.loadExpenses();
//       },

//       error: err => console.log(err)

//     });
// }
// deleteExpense(index: number) {

//   const expense =
//     this.expenses[index];

//   if (!expense.id) {
//     return;
//   }

//   this.budgetService
//     .deleteExpense(expense.id)
//     .subscribe({

//       next: () => {

//         this.loadTripData();

//       },

//       error: err => console.log(err)

//     });

// }

//   get totalSpent(): number {
//     return this.expenses.reduce((sum, e) => sum + (e.amount || 0), 0);
//   }

//   createUserExpenseChart() {
//     const ctx = document.getElementById('userExpenseChart') as HTMLCanvasElement;
//     if (!ctx) return;

//     // Aggregate by user
//     const userMap: { [userId: number]: number } = {};
//     this.expenses.forEach(e => {
//       userMap[e.paidByUserId] = (userMap[e.paidByUserId] || 0) + (e.amount || 0);
//     });

//     // const labels = Object.keys(userMap).map(id => `User ${id}`);
//     const data = Object.values(userMap);

//     new Chart(ctx, {
//       type: 'doughnut',
//       data: {
//         // labels: labels,
//         datasets: [{
//           data: data,
//           backgroundColor: [
//             '#4dc9f6',
//             '#f67019',
//             '#f53794',
//             '#537bc4',
//             '#acc236',
//             '#166a8f',
//             '#00a950'
//           ],
//           hoverOffset: 10,
//           borderWidth: 0
//         }]
//       },
//       options: {
//         responsive: true,
//         maintainAspectRatio: false,
//         plugins: {
//           legend: { display: true },
//           tooltip: { enabled: true }
//         },
//         cutout: '70%'
//       }
//     });
//   }

// }
import { Component, OnInit, OnDestroy } from '@angular/core';
import Chart from 'chart.js/auto';
import { BudgetService } from 'src/app/services/budget.service';
import { DestinationService } from 'src/app/services/destination.service';
import { TripService } from 'src/app/services/trip.service';
import { TeamsService } from 'src/app/services/teams.service';

interface Expense {
  id?: number;
  title: string;
  amount: number;
  notes?: string;
  paidByUserId: number;
  destinationId?: number;
  tripId?: number;
  date?: string;
  time?: string;
}
interface UserBalance {
  userId: number;
  paid: number;
  share: number;
  balance: number;
}
interface Settlement {
  fromUserId: number;
  toUserId: number;
  amount: number;
}
interface Trip {
  id: number;
  title: string;
  totalBudget: number;
  teamId: number;
}
interface TeamMember {
  id: number;
  name: string;
  email: string;
}

@Component({
  selector: 'app-budget',
  templateUrl: './budget.component.html',
  styleUrls: ['./budget.component.css']
})
export class BudgetComponent implements OnInit, OnDestroy {
  Math=Math;
  trips: Trip[] = [];
  destinations: any[] = [];
  expenses: Expense[] = [];
  balances: UserBalance[] = [];
  settlements: Settlement[] = [];
  members: TeamMember[] = [];

  selectedTripId!: number;
  selectedDestinationId!: number;
  totalBudget = 25000;

  // Form Model State
  newExpense: Partial<Expense> = { title: '', amount: 0, paidByUserId: undefined, notes: '' };
  isEditing = false;
  editingExpenseId?: number;

  private chartInstance: any = null;

  constructor(
    private budgetService: BudgetService,
    private tripService: TripService, 
    private destinationService: DestinationService,
    private teamsService: TeamsService
  ) {}

  ngOnInit(): void {
    this.tripService.getTrips().subscribe({
      next: (res) => {
        this.trips = res.body || res;
        if (this.trips.length > 0) {
          this.selectedTripId = this.trips[0].id;
          this.syncTripBudgetAndTeam();
        }
      },
      error: err => console.log(err)
    });
  }

  ngOnDestroy(): void {
    if (this.chartInstance) {
      this.chartInstance.destroy();
    }
  }

  onTripChange() {
    this.cancelEdit();
    this.syncTripBudgetAndTeam();
  }

  syncTripBudgetAndTeam() {
    const trip = this.trips.find(t => t.id == this.selectedTripId);
    this.totalBudget = trip?.totalBudget || 0;

    if (trip && trip.teamId) {
      this.loadTeamMembers(trip.teamId);
    } else {
      this.members = [];
      this.loadDestinations();
    }
  }

  loadTeamMembers(teamId: number) {
    this.teamsService.getMembers(teamId).subscribe({
      next: (res: any) => {
        this.members = res.body || res;
        if (this.members.length > 0 && !this.isEditing) {
          this.newExpense.paidByUserId = this.members[0].id;
        }
        this.loadDestinations();
      },
      error: err => {
        console.log(err);
        this.loadDestinations();
      }
    });
  }

  loadDestinations() {
    this.destinationService.getDestinationsByTrip(this.selectedTripId).subscribe({
      next: (res) => {
        this.destinations = res.body || res;
        if (this.destinations && this.destinations.length > 0) {
          this.selectedDestinationId = this.destinations[0].id;
        }
        this.loadTripData();
      },
      error: err => console.log(err)
    });
  }

  loadTripData() {
    this.loadExpenses();
  }

  loadBalances() {
    this.budgetService.getBalances(this.selectedTripId).subscribe({
      next: (res) => {
        const data = res.body || res;
        this.balances = data.balances || [];
        this.settlements = data.settlements || [];
      },
      error: err => console.log(err)
    });
  }

  loadExpenses() {
    this.budgetService.getExpenses(this.selectedTripId).subscribe({
      next: (res) => {
        this.expenses = res.body || res;
        this.loadBalances();
        this.createUserExpenseChart();
      },
      error: err => console.log(err)
    });
  }

  addExpense() {
    if (!this.newExpense.title || !this.newExpense.amount || !this.newExpense.paidByUserId) {
      return;
    }

    const payload: Expense = {
      title: this.newExpense.title,
      amount: Number(this.newExpense.amount),
      notes: this.newExpense.notes || '',
      paidByUserId: Number(this.newExpense.paidByUserId),
      date:this.newExpense.date,
      time:this.newExpense.time
    };

    this.budgetService.addExpense(
      Number(this.selectedTripId),
      Number(this.selectedDestinationId || 0),
      payload
    ).subscribe({
      next: () => {
        this.resetForm();
        this.loadTripData();
      },
      error: err => console.log(err)
    });
  }

  // Patches existing model values into the main inputs for update requests
  editExpense(index: number) {
    const expense = this.expenses[index];
    this.isEditing = true;
    this.editingExpenseId = expense.id;

    this.newExpense = {
      title: expense.title,
      amount: expense.amount,
      notes: expense.notes || '',
      paidByUserId: expense.paidByUserId,
      date:expense.date,
      time:expense.time
    };
  }

  updateExpense() {
    if (!this.editingExpenseId || !this.newExpense.title || !this.newExpense.amount) {
      return;
    }

    const payload: Expense = {
      id: this.editingExpenseId,
      title: this.newExpense.title,
      amount: Number(this.newExpense.amount),
      notes: this.newExpense.notes || '',
      paidByUserId: Number(this.newExpense.paidByUserId),
      tripId: Number(this.selectedTripId),
      destinationId: Number(this.selectedDestinationId)
    };

    this.budgetService.updateExpense(payload).subscribe({
      next: () => {
        this.cancelEdit();
        this.loadTripData();
      },
      error: err => console.log(err)
    });
  }

  cancelEdit() {
    this.isEditing = false;
    this.editingExpenseId = undefined;
    this.resetForm();
  }

  resetForm() {
    this.newExpense = {
      title: '',
      amount: 0,
      notes: '',
      paidByUserId: this.members.length > 0 ? this.members[0].id : undefined
    };
  }

  deleteExpense(index: number) {
    const expense = this.expenses[index];
    if (!expense.id) return;

    this.budgetService.deleteExpense(expense.id).subscribe({
      next: () => {
        if (this.editingExpenseId === expense.id) {
          this.cancelEdit();
        }
        this.loadTripData();
      },
      error: err => console.log(err)
    });
  }

  // Lookups to convert structural IDs into recognizable strings
  getMemberName(userId: number): string {
    const member = this.members.find(m => m.id === userId);
    return member ? member.name : `User ${userId}`;
  }

  getDestinationName(destId?: number): string {
    if (!destId) return '-';
    const dest = this.destinations.find(d => d.id === destId);
    return dest ? (dest.name || dest.location) : '-';
  }

  get totalSpent(): number {
    return this.expenses.reduce((sum, e) => sum + (e.amount || 0), 0);
  }

  createUserExpenseChart() {
    const ctx = document.getElementById('userExpenseChart') as HTMLCanvasElement;
    if (!ctx) return;

    if (this.chartInstance) {
      this.chartInstance.destroy();
    }

    const userMap: { [userId: number]: number } = {};
    this.expenses.forEach(e => {
      userMap[e.paidByUserId] = (userMap[e.paidByUserId] || 0) + (e.amount || 0);
    });

    // Map labels dynamically to real user names instead of raw numbers
    const labels = Object.keys(userMap).map(id => this.getMemberName(Number(id)));
    const data = Object.values(userMap);

    this.chartInstance = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: labels,
        datasets: [{
          data: data,
          backgroundColor: [
            '#4dc9f6', '#f67019', '#f53794', '#537bc4', '#acc236', '#166a8f', '#00a950'
          ],
          hoverOffset: 10,
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: true },
          tooltip: { enabled: true }
        },
        cutout: '70%'
      }
    });
  }
}