import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DestinationService {

  constructor(private http:HttpClient) { }
  api_url="http://localhost:8080";
  getDestinationsByTrip(tripId: number) {
  return this.http.get<any>(`${this.api_url}/destinations/${tripId}`,{withCredentials:true});
}
createDestination(tripId: number, data: any){
  return this.http.post(
    `${this.api_url}/destinations/${tripId}`,
    data,
    { withCredentials: true }
  );
}
updateDestination(id: number, data: any){
  return this.http.put(
    `${this.api_url}/destinations/${id}`,
    data,
    { withCredentials: true }
  );
}

deleteDestination(id: number){
  return this.http.delete(
    `${this.api_url}/destinations/${id}`,
    { withCredentials: true }
  );
}
}
