import { Component } from '@angular/core';
import { ItineraryService } from 'src/app/services/itinerary.service';
import { TripService } from 'src/app/services/trip.service';
import { forkJoin } from 'rxjs';
import { DestinationService } from 'src/app/services/destination.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
@Component({
    selector: 'app-itinerary',
    templateUrl: './itinerary.component.html',
    styleUrls: ['./itinerary.component.css']
})
export class ItineraryComponent {
    constructor(private fb: FormBuilder,private tripService: TripService, private itineraryService: ItineraryService, private destinationService: DestinationService) { }
    selectedDay = 0;
    selectedTripId: number = -1;
    selectedDestId: number = -1;
    trips: any[] = [];
    itinerary: any[] = [];
    destinations: any[] = [];
    activityForm!: FormGroup;
isModalOpen = false;
isEditMode = false;
currentEditId: number | null = null;
    days: any[] = [ ];
openAddModal() {
  this.isEditMode = false;
  this.isModalOpen = true;

  this.activityForm.reset();

  this.activityForm.patchValue({
    date: this.days[this.selectedDay]?.date
  });
}
openEditModal(act: any) {

  this.isEditMode = true;
  this.isModalOpen = true;
  this.currentEditId = act.id;

  this.activityForm.patchValue({
    destinationId: act.destinationId,
    date: act.date,
    startTime: act.startTime,
    endTime: act.endTime,
    notes: act.notes
  });
}
closeModal() {
  this.isModalOpen = false;
}
submitActivity() {

  if (this.activityForm.invalid) return;

  const formValue = this.activityForm.value;

  if (this.isEditMode && this.currentEditId) {

    this.itineraryService.updateItinerary(this.currentEditId, formValue)
      .subscribe(() => {
        this.loadAllData();
        this.closeModal();
      });

  } else {

    this.itineraryService.createItinerary(this.selectedTripId, formValue)
      .subscribe(() => {
        this.loadAllData();
        this.closeModal();
      });
  }
}
    selectDay(i: number) {
        this.selectedDay = i;
    }

    // addActivity() {

    //     const activity = prompt("Enter activity");

    //     if (!activity) return;

    //     this.days[this.selectedDay].activities.push(activity);

    // }
    addActivity() {

  const destinationId = prompt("Enter Destination ID");
  const date = this.days[this.selectedDay].date;
  const startTime = prompt("Start Time (HH:mm)");
  const endTime = prompt("End Time (HH:mm)");
  const notes = prompt("Notes");

  if (!destinationId || !startTime || !endTime) return;

  const body = {
    destinationId: Number(destinationId),
    date: date,
    startTime: startTime,
    endTime: endTime,
    notes: notes
  };

  this.itineraryService.createItinerary(this.selectedTripId, body)
    .subscribe(() => {
      this.loadAllData(); // refresh UI
    });
}
editActivity(act: any) {

  const startTime = prompt("Edit Start Time", act.startTime);
  const endTime = prompt("Edit End Time", act.endTime);
  const notes = prompt("Edit Notes", act.notes);

  if (!startTime || !endTime) return;

  const body = {
    destinationId: act.destinationId,
    date: act.date,
    startTime: startTime,
    endTime: endTime,
    notes: notes
  };

  this.itineraryService.updateItinerary(act.id, body)
    .subscribe(() => {
      this.loadAllData();
    });
}
deleteActivity(id: number) {

  if (!confirm("Delete this activity?")) return;

  this.itineraryService.deleteItinerary(id)
    .subscribe(() => {
      this.loadAllData();
    });
}
    botOpen = false;

    messages: any[] = [
        { type: 'bot', text: 'Hello! 👋 How can I help you with your trip?' }
    ];

    userInput = "";

    toggleBot() {
        this.botOpen = !this.botOpen;
    }

    sendMessage() {

        if (!this.userInput.trim()) return;

        this.messages.push({ type: 'user', text: this.userInput });

        const response = this.generateResponse(this.userInput.toLowerCase());

        this.messages.push({ type: 'bot', text: response });

        this.userInput = "";

    }

    goaPlaces = [
        "Baga Beach",
        "Calangute Beach",
        "Anjuna Beach",
        "Vagator Beach",
        "Candolim Beach",
        "Fort Aguada",
        "Chapora Fort",
        "Butterfly Beach",
        "Dudhsagar Falls",
        "Fontainhas",
        "Tito's Club",
        "Cafe Mambo",
        "Thalassa Restaurant",
        "Artjuna Cafe"
    ];

    parisPlaces = [
        "Eiffel Tower",
        "Louvre Museum",
        "Notre Dame",
        "Montmartre",
        "Seine River Cruise",
        "Luxembourg Gardens",
        "Arc de Triomphe",
        "Le Marais",
        "Versailles Palace",
        "Cafe de Flore",
        "Les Deux Magots",
        "Angelina Paris"
    ];

    generateResponse(msg: string) {

        msg = msg.toLowerCase();

        if (msg.includes("hello") || msg.includes("hi") || msg.includes("hey")) {
            return "Hello! 👋 How can I help with your trip today?";
        }

        if (msg.includes("goa")) {

            const random = this.getRandom(this.goaPlaces, 5);

            return "Here are some great spots you might enjoy in Goa:\n\n" + random.join(", ");

        }

        if (msg.includes("paris")) {

            const random = this.getRandom(this.parisPlaces, 5);

            return "Here are some popular places you could explore in Paris:\n\n" + random.join(", ");

        }

        if (msg.includes("suggest") || msg.includes("places") || msg.includes("recommend")) {
            return "Sure! Tell me which city or destination you're planning to visit.";
        }

        return "I'm here to help with travel ideas, destinations, and trip planning. What would you like to explore?";
    }

    getRandom(arr: any[], count: number) {

        const shuffled = [...arr].sort(() => 0.5 - Math.random());

        return shuffled.slice(0, count);

    }

    // proper
    ngOnInit() {
        this.loadActiveTrips();
        this.activityForm = this.fb.group({
    destinationId: ['', Validators.required],
    date: ['', Validators.required],
    startTime: ['', Validators.required],
    endTime: ['', Validators.required],
    notes: ['']
  });
    }
    loadAllData() {

        forkJoin({
            destinations: this.destinationService.getDestinationsByTrip(this.selectedTripId),
            itinerary: this.itineraryService.getItineraryByTrip(this.selectedTripId,this.selectedDestId)
        }).subscribe(res => {
          console.log(res);
            this.destinations = res.destinations.body;
            this.itinerary = res.itinerary.body;
            console.log(this.destinations)
            console.log(this.itinerary);
            this.mergeData();
            this.buildDays();
        });

    }
    mergeData() {

        this.itinerary = this.itinerary.map(item => {

            const dest = this.destinations.find(d => d.id === item.destinationId);

            return {
                ...item,
                destinationName: dest?.name || 'Unknown',
                location: dest?.location || ''
            };

        });
        console.log(this.itinerary);

    }
    loadActiveTrips() {
        this.tripService.getActiveTrips().subscribe({
            next: (res) => {
                this.trips = res.body;
                console.log("trips:", this.trips);
            },
            error: (err) => {
                console.error(err);
            }
        });
    }
    onTripChange(event: any) {
        this.selectedTripId = Number(event.target.value);
        console.log("selected trip id:", this.selectedTripId);
        if (this.selectedTripId) {
            this.loadAllData();
        }
    }
    onDestinationChange(event: any) {
        this.selectedDestId = Number(event.target.value);
        console.log("selected trip id:", this.selectedDestId);
        if (this.selectedDestId) {
            this.loadAllData();
        }
    }
    // buildDays() {

    //     const grouped: any = {};

    //     // group by date
    //     this.itinerary.forEach(item => {

    //         if (!grouped[item.date]) {
    //             grouped[item.date] = [];
    //         }

    //         const activityText = `${item.startTime} - ${item.endTime} : ${item.destinationName}`;

    //         grouped[item.date].push(activityText);

    //     });

    //     // convert to days array
    //     this.days = Object.keys(grouped).map((date, index) => ({
    //         title: `Day ${index + 1} (${date})`,
    //         activities: grouped[date]
    //     }));

    //     // reset selected day
    //     this.selectedDay = 0;

    // }
    buildDays() {

  const grouped: any = {};

  this.itinerary.forEach(item => {

    if (!grouped[item.date]) {
      grouped[item.date] = [];
    }

    grouped[item.date].push({
      id: item.id,
      destinationId: item.destinationId,
      date: item.date,
      startTime: item.startTime,
      endTime: item.endTime,
      notes: item.notes,
      text: `${item.startTime} - ${item.endTime} : ${item.destinationName}`
    });

  });

  this.days = Object.keys(grouped).map((date, index) => ({
    title: `Day ${index + 1} (${date})`,
    date: date,
    activities: grouped[date]
  }));

  this.selectedDay = 0;
  console.log(this.days);
}

}