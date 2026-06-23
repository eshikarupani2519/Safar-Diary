import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, AfterViewInit, NgZone, OnInit } from '@angular/core';
import { TeamsService } from 'src/app/services/teams.service';

import { TripService } from 'src/app/services/trip.service';

@Component({
  selector: 'app-trips',
  templateUrl: './trip.component.html',
  styleUrls: ['./trip.component.css']
})
export class TripComponent {

  destinations: any[] = [];
  tripPhotos: any[] = [];
isEditMode = false;
editId: number | null = null;
  // NEW TRIP POPUP VARIABLES
  showTripForm = false;

teams:any[] = [];

newTrip:any = {
  title:'',
  description:'',
  startDate:'',
  endDate:'',
  totalBudget:0,
  teamId:null
};

  trips:any[] = [];
  activeTrips:any[] = [];
previousTrips:any[] = [];

  // Pexels API Key
  PEXELS_API_KEY = 'Q6EU0WjpTkWbqYl4UyyROXwbPwKjG4w2D8XgceuBve0PCYbyvc5kOvGK';

  constructor(private http: HttpClient, private ngZone: NgZone,private tripService:TripService,private teamsService: TeamsService){}
  loadTeams(){

  this.teamsService.getTeams().subscribe((res:any) => {

    this.teams = res.body;

  });

}
loadTrips(){

  this.tripService.getTrips().subscribe(res => {

    const allTrips = res.body;
console.log(allTrips);
    this.activeTrips = allTrips.filter((t:any) => t.activeYn);
    this.previousTrips = allTrips.filter((t:any) => !t.activeYn);

  });

}
  ngOnInit(){

    const saved = localStorage.getItem("tripMemories");

    if(saved){
      this.tripPhotos = JSON.parse(saved);
    }
    this.loadTrips();
    this.loadTeams();
  }

  uploadPhotos(event:any){
    const files = event.target.files;
    this.handleFiles(files);
  }


  handleFiles(files:any){

    for(let i=0;i<files.length;i++){

      const file = files[i];
      const reader = new FileReader();

      reader.onload = (e:any)=>{

        const memory = {
          image: e.target.result,
          destination: this.destinations[0]?.name || "Trip",
          date: new Date().toLocaleDateString()
        };

        this.tripPhotos.push(memory);

        localStorage.setItem(
          "tripMemories",
          JSON.stringify(this.tripPhotos)
        );

      };

      reader.readAsDataURL(file);

    }

  }


  onDragOver(event:any){
    event.preventDefault();
  }


  onDrop(event:any){

    event.preventDefault();

    const files = event.dataTransfer.files;

    this.handleFiles(files);

  }


  removePhoto(index:number){

    this.tripPhotos.splice(index,1);

    localStorage.setItem(
      "tripMemories",
      JSON.stringify(this.tripPhotos)
    );

  }

  // NEW TRIP FORM METHODS

  openTripForm(){
    this.showTripForm = true;
  }

  closeTripForm(){
    this.showTripForm = false;
  }

addTrip(){

  this.tripService.createTrip(this.newTrip)
    .subscribe(() => {

      this.loadTrips();
      this.resetForm();

    });

}
editTrip(trip:any){

  this.isEditMode = true;
  this.editId = trip.id;

  this.newTrip = {
    title: trip.title,
    description: trip.description,
    startDate: trip.startDate,
    endDate: trip.endDate,
    totalBudget: trip.totalBudget,
    teamId: trip.teamId
  };

  this.showTripForm = true;

}
updateTrip(){

  if(!this.editId) return;

  this.tripService.updateTrip(this.editId, this.newTrip)
    .subscribe(() => {

      this.loadTrips();
      this.resetForm();

    });

}
deleteTrip(id:number){

  if(!confirm("Delete this trip?")) return;

  this.tripService.deleteTrip(id)
    .subscribe(() => {

      this.loadTrips();

    });

}
resetForm(){

  this.newTrip = {
    title:'',
    description:'',
    startDate:'',
    endDate:'',
    totalBudget:0,
    teamId:null
  };

  this.isEditMode = false;
  this.editId = null;
  this.showTripForm = false;

}
endTrip(id:number){

  this.tripService.endTrip(id)
    .subscribe(() => {

      this.loadTrips();

    });

}

}