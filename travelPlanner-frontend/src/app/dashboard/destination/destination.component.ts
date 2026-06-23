// import { HttpClient, HttpHeaders } from '@angular/common/http';
// import { Component, NgZone } from '@angular/core';
// import { TripService } from 'src/app/services/trip.service';
// import * as L from 'leaflet';
// import 'leaflet-routing-machine';
// import { DashboardService } from 'src/app/services/dashboard.service';
// import { DestinationService } from 'src/app/services/destination.service';
// @Component({
//   selector: 'app-destination',
//   templateUrl: './destination.component.html',
//   styleUrls: ['./destination.component.css']
// })
// export class DestinationComponent {
//   // trips: any[] = [];
//   // destinations: any[] = [];
//   // selectedTripId!: number;


//   //   map!: L.Map;
//   //   waypoints: L.LatLng[] = [];

//   //   tripPhotos: any[] = [];

//   //   // NEW TRIP POPUP VARIABLES
//   //   showTripForm = false;

//   //   newTrip:any = {
//   //     destination:'',
//   //     startDate:'',
//   //     endDate:''
//   //   };



//   //   // Pexels API Key
//   //   PEXELS_API_KEY = 'Q6EU0WjpTkWbqYl4UyyROXwbPwKjG4w2D8XgceuBve0PCYbyvc5kOvGK';

//   //   // Hardcoded destinations
//   //   destinationUrls = [
//   //     "https://www.google.com/maps/place/Baga+Beach",
//   //     "https://www.google.com/maps/place/Tito+Club+Goa",
//   //     "https://www.google.com/maps/place/Calangute+Beach"
//   //   ];

//   //   // Hardcoded coordinates
//   //   coords: any = {
//   //     "Baga Beach": {lat:15.5553, lon:73.7517},
//   //     "Tito Club Goa": {lat:15.5567, lon:73.7540},
//   //     "Calangute Beach": {lat:15.5443, lon:73.7553}
//   //   };

//   //   constructor(private http: HttpClient, private ngZone: NgZone,private tripService:TripService){}
//   // loadActiveTrips(){
//   //   this.tripService.getActiveTrips().subscribe({
//   //     next: (res) => {
//   //       this.trips = res.body;
//   //     },
//   //     error: (err) => {
//   //       console.error(err);
//   //     }
//   //   });
//   // }
//   //   ngOnInit(){

//   //     const saved = localStorage.getItem("tripMemories");

//   //     if(saved){
//   //       this.tripPhotos = JSON.parse(saved);
//   //     }
//   //     this.loadActiveTrips();
//   //   }

//   //   ngAfterViewInit() {

//   //     delete (L.Icon.Default.prototype as any)._getIconUrl;

//   //     L.Icon.Default.mergeOptions({
//   //       iconRetinaUrl:'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
//   //       iconUrl:'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
//   //       shadowUrl:'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png'
//   //     });

//   //     this.map = L.map('map').setView([15.5553,73.7517],10);

//   //     L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
//   //       attribution:'OpenStreetMap'
//   //     }).addTo(this.map);

//   //     setTimeout(() => {
//   //       this.map.invalidateSize();
//   //     }, 500);

//   //     this.loadDestinations();
//   //   }

//   // onTripChange(event: any){
//   //   this.selectedTripId = event.target.value;

//   //   if(this.selectedTripId){
//   //     this.loadDestinations();
//   //   }
//   // }
//   //   loadDestinations() {

//   //     this.destinations = [];
//   //     this.waypoints = [];

//   //     let requestsCompleted = 0;

//   //     const headers = new HttpHeaders({
//   //       Authorization: this.PEXELS_API_KEY
//   //     });

//   //     this.destinationUrls.forEach((url,index)=>{

//   //       const place = this.extractPlaceName(url);

//   //       const api = `https://api.pexels.com/v1/search?query=${place}&per_page=1`;

//   //       this.http.get<any>(api,{headers}).subscribe(res=>{

//   //         let imageUrl = '';

//   //         if(res.photos && res.photos.length>0){
//   //           imageUrl = res.photos[0].src.medium;
//   //         }

//   //         const coord = this.coords[place];

//   //         if(!coord) return;

//   //         const lat = coord.lat;
//   //         const lon = coord.lon;

//   //         const destObj = {
//   //           name: place,
//   //           lat: lat,
//   //           lon: lon,
//   //           type: "ATTRACTION",
//   //           image: imageUrl,
//   //           url: url
//   //         };

//   //         this.ngZone.run(()=> this.destinations.push(destObj));

//   //         this.waypoints.push(L.latLng(lat,lon));

//   //         const marker = L.marker([lat,lon],{
//   //           icon: L.divIcon({
//   //             className:'numbered-marker',
//   //             html:`<div style="background:#007bff;color:white;border-radius:50%;width:25px;height:25px;line-height:25px;text-align:center;">${index+1}</div>`,
//   //             iconSize:[25,25],
//   //             iconAnchor:[12,12]
//   //           })
//   //         }).addTo(this.map);

//   //         marker.bindPopup(`
//   //           <h3>${place}</h3>
//   //           <img src="${imageUrl}" width="200"><br/>
//   //           <a href="${url}" target="_blank">Open in Google Maps</a>
//   //         `);

//   //         requestsCompleted++;

//   //         if(requestsCompleted === this.destinationUrls.length){
//   //           this.drawRoute();
//   //         }

//   //       });

//   //     });

//   //   }


//   //   drawRoute(){

//   //     if(this.waypoints.length < 2) return;

//   //     (L as any).Routing.control({
//   //       waypoints:this.waypoints,
//   //       routeWhileDragging:false,
//   //       addWaypoints:false,
//   //       show:true,
//   //       container:document.getElementById('route-instructions')
//   //     }).addTo(this.map);

//   //   }


//   //   extractPlaceName(url:string){

//   //     try{
//   //       const part = url.split("/place/")[1];
//   //       return decodeURIComponent(part.split("/")[0]).replace(/\+/g," ");
//   //     } catch {
//   //       return "";
//   //     }

//   //   }


//   //   uploadPhotos(event:any){
//   //     const files = event.target.files;
//   //     this.handleFiles(files);
//   //   }


//   //   handleFiles(files:any){

//   //     for(let i=0;i<files.length;i++){

//   //       const file = files[i];
//   //       const reader = new FileReader();

//   //       reader.onload = (e:any)=>{

//   //         const memory = {
//   //           image: e.target.result,
//   //           destination: this.destinations[0]?.name || "Trip",
//   //           date: new Date().toLocaleDateString()
//   //         };

//   //         this.tripPhotos.push(memory);

//   //         localStorage.setItem(
//   //           "tripMemories",
//   //           JSON.stringify(this.tripPhotos)
//   //         );

//   //       };

//   //       reader.readAsDataURL(file);

//   //     }

//   //   }


//   //   onDragOver(event:any){
//   //     event.preventDefault();
//   //   }


//   //   onDrop(event:any){

//   //     event.preventDefault();

//   //     const files = event.dataTransfer.files;

//   //     this.handleFiles(files);

//   //   }


//   //   removePhoto(index:number){

//   //     this.tripPhotos.splice(index,1);

//   //     localStorage.setItem(
//   //       "tripMemories",
//   //       JSON.stringify(this.tripPhotos)
//   //     );

//   //   }


//   //   focusDestination(destinationName:string){

//   //     const coord = this.coords[destinationName];

//   //     if(!coord) return;

//   //     this.map.setView([coord.lat, coord.lon], 15);

//   //     L.marker([coord.lat, coord.lon])
//   //       .addTo(this.map)
//   //       .bindPopup(destinationName)
//   //       .openPopup();

//   //   }


//   //   // NEW TRIP FORM METHODS

//   //   openTripForm(){
//   //     this.showTripForm = true;
//   //   }

//   //   closeTripForm(){
//   //     this.showTripForm = false;
//   //   }

//   // addTrip(){

//   //   if(!this.newTrip.destination || !this.newTrip.startDate || !this.newTrip.endDate){
//   //     return;
//   //   }

//   //   const payload = {
//   //     title: this.newTrip.destination,
//   //     description: "Trip to " + this.newTrip.destination,
//   //     startDate: this.newTrip.startDate,
//   //     endDate: this.newTrip.endDate,
//   //     totalBudget: 0,
//   //     teamId: 1   // ⚠️ hardcoded for now
//   //   };

//   //   this.tripService.createTrip(payload).subscribe((res:any) => {

//   //     this.loadActiveTrips(); // refresh list

//   //     this.newTrip = {
//   //       destination:'',
//   //       startDate:'',
//   //       endDate:''
//   //     };

//   //     this.showTripForm = false;

//   //   });

//   // }

//   trips: any[] = [];
//   destinations: any[] = [];
//   selectedTripId!: number;
// showDestinationForm = false;
// isEditMode = false;
// editId: number | null = null;
// newDestination: any = {
//   name: '',
//   type: '',
//   location: '',
//   estimatedCost: '',
//   notes: '',
//   hotel: ''
// };
//   map!: L.Map;
//   waypoints: L.LatLng[] = [];

//   tripPhotos: any[] = [];



//   itinerary: any[] = [];
//   PEXELS_API_KEY = 'Q6EU0WjpTkWbqYl4UyyROXwbPwKjG4w2D8XgceuBve0PCYbyvc5kOvGK';

//   constructor(
//     private http: HttpClient,
//     private ngZone: NgZone,
//     private tripService: TripService,
//     private destinationService: DestinationService
//   ) { }

//   loadActiveTrips() {
//     this.tripService.getActiveTrips().subscribe({
//       next: (res) => {
//         this.trips = res.body;
//         console.log("trips:", this.trips);
//       },
//       error: (err) => {
//         console.error(err);
//       }
//     });
//   }

//   ngOnInit() {
//     const saved = localStorage.getItem("tripMemories");

//     if (saved) {
//       this.tripPhotos = JSON.parse(saved);
//     }

//     this.loadActiveTrips();
//   }

//   ngAfterViewInit() {

//     delete (L.Icon.Default.prototype as any)._getIconUrl;

//     L.Icon.Default.mergeOptions({
//       iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
//       iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
//       shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png'
//     });

//     this.map = L.map('map').setView([15.5553, 73.7517], 10);

//     L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
//       attribution: 'OpenStreetMap'
//     }).addTo(this.map);

//     setTimeout(() => {
//       this.map.invalidateSize();
//     }, 500);
//   }

//   // ✅ FIXED (only change: Number())
//   onTripChange(event: any) {
//     this.selectedTripId = Number(event.target.value);
//     console.log("selected trip id:", this.selectedTripId);
//     if (this.selectedTripId) {
//       this.loadDestinations();
//     }
//   }
//   extractSearchQuery(location: string): string {



//     // If it's a Google Maps URL
//     if (location.includes("google.com/maps")) {

//       try {
//         const part = location.split("/place/")[1];
//         const placeFromUrl = decodeURIComponent(part.split("/")[0]).replace(/\+/g, " ");
//         return placeFromUrl;
//       } catch {
//         return location;
//       }

//     }

//     // Otherwise normal text
//     return `${name}, ${location}`;
//   }
//   // ✅ UPDATED: backend + geo + pexels (minimal structure change)
//   loadDestinations() {
//     this.map.eachLayer((layer: any) => {
//       if (layer instanceof L.Marker) {
//         this.map.removeLayer(layer);
//       }
//     });
//     this.destinations = [];
//     this.waypoints = [];

//     const headers = new HttpHeaders({
//       Authorization: this.PEXELS_API_KEY
//     });

//     this.destinationService.getDestinationsByTrip(this.selectedTripId)
//       .subscribe(res => {

//         const list = res.body;
//         console.log("destinations:", list);
//         let requestsCompleted = 0;

//         list.forEach((dest: any, index: number) => {

//           const place = dest.name;

//           // 🌍 GEO API
//           const query = this.extractSearchQuery(dest.location);

//           const geoUrl = `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q=${encodeURIComponent(query)}`;

//           this.http.get<any>(geoUrl).subscribe(geoRes => {
//             console.log("QUERY:", query);
//             console.log("GEO RESPONSE:", geoRes);


//             if (!geoRes || geoRes.length === 0) return;

//             const lat = parseFloat(geoRes[0].lat);
//             const lon = parseFloat(geoRes[0].lon);
//             console.log("lat:", lat, " long:", lon);
//             // 📸 PEXELS
//             const api = `https://api.pexels.com/v1/search?query=${place}&per_page=1`;

//             this.http.get<any>(api, { headers }).subscribe(imgRes => {

//               let imageUrl = '';

//               if (imgRes.photos && imgRes.photos.length > 0) {
//                 imageUrl = imgRes.photos[0].src.medium;
//               }

//               const destObj = {
//                 id: dest.id, // 🔥 IMPORTANT for edit/delete later
//                 name: place,
//                 lat: lat,
//                 lon: lon,
//                 type: dest.type,
//                 image: imageUrl,
//                 location: dest.location,
//                 estimatedCost: dest.estimatedCost,
//                 notes: dest.notes,
//                 hotel: dest.hotel,
//                 url: `https://www.google.com/maps?q=${lat},${lon}`
//               };

//               this.ngZone.run(() => this.destinations.push(destObj));

//               this.waypoints.push(L.latLng(lat, lon));

//               const marker = L.marker([lat, lon], {
//                 icon: L.divIcon({
//                   className: 'numbered-marker',
//                   html: `<div style="background:#007bff;color:white;border-radius:50%;width:25px;height:25px;line-height:25px;text-align:center;">${index + 1}</div>`,
//                   iconSize: [25, 25],
//                   iconAnchor: [12, 12]
//                 })
//               }).addTo(this.map);

//               marker.bindPopup(`
//                 <h3>${place}</h3>
//                 <img src="${imageUrl}" width="200"><br/>
//                 <p>${dest.location}</p>
//               `);

//               requestsCompleted++;

//               if (requestsCompleted === list.length) {
//                 this.drawRoute();
//               }

//             });

//           });

//         });
//         if (requestsCompleted === list.length) {
//           this.drawRoute();

//         }
//       });

//   }

//   drawRoute() {

//     if (this.waypoints.length < 2) return;

//     (L as any).Routing.control({
//       waypoints: this.waypoints,
//       routeWhileDragging: false,
//       addWaypoints: false,
//       show: true,
//       container: document.getElementById('route-instructions'),
//       language: 'en', // 🔥 ADD THIS
//       router: (L as any).Routing.osrmv1({
//         language: 'en' // 🔥 ADD THIS ALSO
//       })
//     }).addTo(this.map);

//   }

//   uploadPhotos(event: any) {
//     const files = event.target.files;
//     this.handleFiles(files);
//   }

//   handleFiles(files: any) {

//     for (let i = 0; i < files.length; i++) {

//       const file = files[i];
//       const reader = new FileReader();

//       reader.onload = (e: any) => {

//         const memory = {
//           image: e.target.result,
//           destination: this.destinations[0]?.name || "Trip",
//           date: new Date().toLocaleDateString()
//         };

//         this.tripPhotos.push(memory);

//         localStorage.setItem(
//           "tripMemories",
//           JSON.stringify(this.tripPhotos)
//         );

//       };

//       reader.readAsDataURL(file);

//     }

//   }

//   onDragOver(event: any) {
//     event.preventDefault();
//   }

//   onDrop(event: any) {
//     event.preventDefault();
//     const files = event.dataTransfer.files;
//     this.handleFiles(files);
//   }

//   removePhoto(index: number) {
//     this.tripPhotos.splice(index, 1);
//     localStorage.setItem("tripMemories", JSON.stringify(this.tripPhotos));
//   }

//   focusDestination(destinationName: string) {
//     const found = this.destinations.find(d => d.name === destinationName);
//     if (!found) return;

//     this.map.setView([found.lat, found.lon], 15);

//     L.marker([found.lat, found.lon])
//       .addTo(this.map)
//       .bindPopup(destinationName)
//       .openPopup();
//   }

//   openDestinationForm(){
//   this.showDestinationForm = true;
// }

// closeDestinationForm(){
//   this.showDestinationForm = false;
// }
// addDestination(){

//   if(!this.selectedTripId){
//     alert("Select trip first");
//     return;
//   }

//   this.destinationService.createDestination(this.selectedTripId, this.newDestination)
//     .subscribe(() => {

//       this.loadDestinations(); // refresh map + table + gallery

//       this.newDestination = {
//         name: '',
//         type: '',
//         location: '',
//         estimatedCost: '',
//         notes: '',
//         hotel: ''
//       };

//       this.showDestinationForm = false;

//     });

// }
// editDestination(dest: any){

//   this.isEditMode = true;
//   this.editId = dest.id;

//   this.newDestination = {
//     name: dest.name,
//     type: dest.type,
//     location: dest.location,
//     estimatedCost: dest.estimatedCost,
//     notes: dest.notes,
//     hotel: dest.hotel
//   };

//   this.showDestinationForm = true;

// }
// updateDestination(){

//   if(!this.editId) return;

//   this.destinationService.updateDestination(this.editId, this.newDestination)
//     .subscribe(() => {

//       this.loadDestinations();

//       this.resetForm();

//     });

// }
// deleteDestination(id: number){

//   if(!confirm("Are you sure you want to delete?")) return;

//   this.destinationService.deleteDestination(id)
//     .subscribe(() => {

//       this.loadDestinations();

//     });

// }
// resetForm(){

//   this.newDestination = {
//     name: '',
//     type: '',
//     location: '',
//     estimatedCost: '',
//     notes: '',
//     hotel: ''
//   };

//   this.isEditMode = false;
//   this.editId = null;
//   this.showDestinationForm = false;

// }
// }

import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, NgZone } from '@angular/core';
import { TripService } from 'src/app/services/trip.service';
import * as L from 'leaflet';
import 'leaflet-routing-machine';
import { DashboardService } from 'src/app/services/dashboard.service';
import { DestinationService } from 'src/app/services/destination.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-destination',
  templateUrl: './destination.component.html',
  styleUrls: ['./destination.component.css']
})
export class DestinationComponent {
  trips: any[] = [];
  destinations: any[] = [];
  selectedTripId!: number;
  showDestinationForm = false;
  isEditMode = false;
  editId: number | null = null;

  newDestination: any = {
    name: '',
    type: '',
    location: '',
    estimatedCost: '',
    notes: '',
    hotel: ''
  };

  map!: L.Map;
  waypoints: L.LatLng[] = [];
  tripPhotos: any[] = [];
  itinerary: any[] = [];
  loadedCoords: { lat: number, lon: number }[] = [];
  PEXELS_API_KEY = 'Q6EU0WjpTkWbqYl4UyyROXwbPwKjG4w2D8XgceuBve0PCYbyvc5kOvGK';
  tripRegion = '';
  constructor(
    private http: HttpClient,
    private ngZone: NgZone,
    private tripService: TripService,
    private destinationService: DestinationService,
    private router:Router
  ) { }
  
  loadActiveTrips() {
    this.tripService.getActiveTrips().subscribe({
      next: (res) => {
        this.trips = res.body;
        console.log("trips:", this.trips);
      },
      error: (err) => {
        if(err.status==401)this.router.navigate(['login']);
        console.error(err);
      }
    });
  }

  ngOnInit() {
    const saved = localStorage.getItem("tripMemories");
    if (saved) {
      this.tripPhotos = JSON.parse(saved);
    }
    this.loadActiveTrips();
  }

  ngAfterViewInit() {
    delete (L.Icon.Default.prototype as any)._getIconUrl;

    L.Icon.Default.mergeOptions({
      iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
      iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
      shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png'
    });

    this.map = L.map('map').setView([15.5553, 73.7517], 10);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: 'OpenStreetMap'
    }).addTo(this.map);

    setTimeout(() => {
      this.map.invalidateSize();
    }, 500);
  }

  onTripChange(event: any) {
    this.selectedTripId = Number(event.target.value);
    console.log("selected trip id:", this.selectedTripId);
    if (this.selectedTripId) {
      this.loadDestinations();
    }
  }

  extractSearchQuery(location: string): string {
    if (location.includes("google.com/maps")) {
      try {
        const part = location.split("/place/")[1];
        return decodeURIComponent(part.split("/")[0]).replace(/\+/g, " ");
      } catch {
        return location;
      }
    }
    return location;
  }
  // extractSearchQuery(location: string): string {

  //   if (location.includes("google.com/maps")) {
  //     try {
  //       const part = location.split("/place/")[1];
  //       return decodeURIComponent(part.split("/")[0])
  //         .replace(/\+/g, " ");
  //     } catch {
  //       return location;
  //     }
  //   }

  //   if (this.tripRegion) {
  //     return `${location}, ${this.tripRegion}`;
  //   }

  //   return location;
  // }

  loadDestinations() {
    // Clear existing markers from map
    this.map.eachLayer((layer: any) => {
      if (layer instanceof L.Marker) {
        this.map.removeLayer(layer);
      }
    });

    this.destinations = [];
    this.waypoints = [];
    this.loadedCoords = [];
    const headers = new HttpHeaders({
      Authorization: this.PEXELS_API_KEY
    });

    this.destinationService.getDestinationsByTrip(this.selectedTripId)
      .subscribe(res => {
        const list = res.body || [];
        console.log("destinations:", list);
        let requestsCompleted = 0;

        if (list.length === 0) return;

        list.forEach((dest: any, index: number) => {
          const place = dest.name;
          const query = this.extractSearchQuery(dest.location);
          // let query = dest.location;

          // if (
          //   this.tripRegion &&
          //   !query.toLowerCase().includes(this.tripRegion.toLowerCase())
          // ) {
          //   query = `${query}, ${this.tripRegion}`;
          // }

          // console.log("Searching:", query);
          const geoUrl = `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q=${encodeURIComponent(query)}`;

          this.http.get<any>(geoUrl).subscribe({
            next: (geoRes) => {
              if (!geoRes || geoRes.length === 0) {
                requestsCompleted++;
                if (requestsCompleted === list.length) this.drawRoute();
                return;
              }

              const lat = parseFloat(geoRes[0].lat);
              const lon = parseFloat(geoRes[0].lon);
              // let chosenLocation = geoRes[0];

              // // If we already plotted some destinations,
              // // choose the result nearest to the last one.
              // if (this.loadedCoords.length > 0) {

              //   const previous =
              //     this.loadedCoords[this.loadedCoords.length - 1];

              //   chosenLocation = geoRes.reduce(
              //     (best: any, current: any) => {

              //       const bestDistance =
              //         this.distanceKm(
              //           previous.lat,
              //           previous.lon,
              //           parseFloat(best.lat),
              //           parseFloat(best.lon)
              //         );

              //       const currentDistance =
              //         this.distanceKm(
              //           previous.lat,
              //           previous.lon,
              //           parseFloat(current.lat),
              //           parseFloat(current.lon)
              //         );

              //       return currentDistance < bestDistance
              //         ? current
              //         : best;
              //     }
              //   );
              // }

              // const lat = parseFloat(chosenLocation.lat);
              // const lon = parseFloat(chosenLocation.lon);
              // if (!this.tripRegion) {

              //   const parts = chosenLocation.display_name
              //     .split(',')
              //     .map((x: string) => x.trim());

              //   if (parts.length >= 3) {

              //     this.tripRegion =
              //       parts[parts.length - 4] ||   // city/town
              //       parts[parts.length - 3] ||   // district
              //       '';

              //     console.log(
              //       "Trip region set to:",
              //       this.tripRegion
              //     );
              //   }
              // }
              // // Save for future comparisons
              // this.loadedCoords.push({
              //   lat,
              //   lon
              // });

              // console.log(
              //   "Selected Location:",
              //   chosenLocation.display_name
              // );

              const api = `https://api.pexels.com/v1/search?query=${encodeURIComponent(place)}&per_page=1`;

              this.http.get<any>(api, { headers }).subscribe({
                next: (imgRes) => {
                  let imageUrl = '';
                  if (imgRes.photos && imgRes.photos.length > 0) {
                    imageUrl = imgRes.photos[0].src.medium;
                  }

                  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`;

                  const destObj = {
                    id: dest.id,
                    name: place,
                    lat: lat,
                    lon: lon,
                    type: dest.type,
                    image: imageUrl,
                    location: dest.location,
                    estimatedCost: dest.estimatedCost,
                    notes: dest.notes,
                    hotel: dest.hotel,
                    url: googleMapsUrl
                  };

                  this.ngZone.run(() => this.destinations.push(destObj));
                  this.waypoints.push(L.latLng(lat, lon));

                  // UI MARKER MATCHING THE COMMENTED STYLE
                  const marker = L.marker([lat, lon], {
                    icon: L.divIcon({
                      className: 'numbered-marker',
                      html: `<div style="background:#007bff;color:white;border-radius:50%;width:25px;height:25px;line-height:25px;text-align:center;font-weight:bold;">${index + 1}</div>`,
                      iconSize: [25, 25],
                      iconAnchor: [12, 12]
                    })
                  }).addTo(this.map);

                  // POPUP UI MATCHING THE COMMENTED UI STRUCTURE WITH UPDATED CONTEXT INFO
                  marker.bindPopup(`
                    <h3>${place}</h3>
                    ${imageUrl ? `<img src="${imageUrl}" width="200" style="border-radius:4px; margin-bottom: 5px;"><br/>` : ''}
                    <p style="margin:5px 0;">${dest.location}</p>
                    <a href="${googleMapsUrl}" target="_blank">Open in Google Maps</a>
                  `);

                  requestsCompleted++;
                  if (requestsCompleted === list.length) {
                    this.drawRoute();
                  }
                },
                error: () => {
                  requestsCompleted++;
                  if (requestsCompleted === list.length) this.drawRoute();
                }
              });
            },
            error: () => {
              requestsCompleted++;
              if (requestsCompleted === list.length) this.drawRoute();
            }
          });
        });
      });
  }

  drawRoute() {
    if (this.waypoints.length < 2) return;

    // Matches UI settings from original commented routing controls
    (L as any).Routing.control({
      waypoints: this.waypoints,
      routeWhileDragging: false,
      addWaypoints: false,
      show: true,
      container: document.getElementById('route-instructions'),
      language: 'en',
      router: (L as any).Routing.osrmv1({
        language: 'en'
      })
    }).addTo(this.map);
  }

  uploadPhotos(event: any) {
    const files = event.target.files;
    this.handleFiles(files);
  }

  handleFiles(files: any) {
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const reader = new FileReader();

      reader.onload = (e: any) => {
        const memory = {
          image: e.target.result,
          destination: this.destinations[0]?.name || "Trip",
          date: new Date().toLocaleDateString()
        };

        this.tripPhotos.push(memory);
        localStorage.setItem("tripMemories", JSON.stringify(this.tripPhotos));
      };

      reader.readAsDataURL(file);
    }
  }

  onDragOver(event: any) {
    event.preventDefault();
  }

  onDrop(event: any) {
    event.preventDefault();
    const files = event.dataTransfer.files;
    this.handleFiles(files);
  }

  removePhoto(index: number) {
    this.tripPhotos.splice(index, 1);
    localStorage.setItem("tripMemories", JSON.stringify(this.tripPhotos));
  }

  focusDestination(destinationName: string) {
    const found = this.destinations.find(d => d.name === destinationName);
    if (!found) return;

    this.map.setView([found.lat, found.lon], 15);

    L.marker([found.lat, found.lon])
      .addTo(this.map)
      .bindPopup(destinationName)
      .openPopup();
  }

  openDestinationForm() {
    this.showDestinationForm = true;
  }

  closeDestinationForm() {
    this.showDestinationForm = false;
  }

  addDestination() {
    if (!this.selectedTripId) {
      alert("Select trip first");
      return;
    }

    this.destinationService.createDestination(this.selectedTripId, this.newDestination)
      .subscribe(() => {
        this.loadDestinations();
        this.newDestination = {
          name: '',
          type: '',
          location: '',
          estimatedCost: '',
          notes: '',
          hotel: ''
        };
        this.showDestinationForm = false;
      });
  }

  editDestination(dest: any) {
    this.isEditMode = true;
    this.editId = dest.id;

    this.newDestination = {
      name: dest.name,
      type: dest.type,
      location: dest.location,
      estimatedCost: dest.estimatedCost,
      notes: dest.notes,
      hotel: dest.hotel
    };

    this.showDestinationForm = true;
  }

  updateDestination() {
    if (!this.editId) return;

    this.destinationService.updateDestination(this.editId, this.newDestination)
      .subscribe(() => {
        this.loadDestinations();
        this.resetForm();
      });
  }

  deleteDestination(id: number) {
    if (!confirm("Are you sure you want to delete?")) return;

    this.destinationService.deleteDestination(id)
      .subscribe(() => {
        this.loadDestinations();
      });
  }

  resetForm() {
    this.newDestination = {
      name: '',
      type: '',
      location: '',
      estimatedCost: '',
      notes: '',
      hotel: ''
    };
    this.isEditMode = false;
    this.editId = null;
    this.showDestinationForm = false;
  }
}