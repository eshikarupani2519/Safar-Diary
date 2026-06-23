import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ItineraryService {
api_url="http://localhost:8080";
  constructor(private http:HttpClient) { }
  getItineraryByTrip(tripId: number,destId:number){
  return this.http.get<any>(`${this.api_url}/itinerary/${tripId}/${destId}`,{withCredentials:true});
}
createItinerary(tripId: number, body: any) {
  return this.http.post(`${this.api_url}/itinerary/${tripId}/${body.destinationId}`, body,{withCredentials:true});
}

updateItinerary(id: number, body: any) {
  return this.http.put(`${this.api_url}/itinerary/${id}`, body,{withCredentials:true});
}

deleteItinerary(id: number) {
  return this.http.delete(`${this.api_url}/itinerary/${id}`,{withCredentials:true});
}
}
