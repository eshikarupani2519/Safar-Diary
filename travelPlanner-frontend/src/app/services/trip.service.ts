import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
export interface Trip {
  id: number;
  title: string;
  totalBudget: number;
  description?: string;
  startDate?: string;
  endDate?: string;
}
@Injectable({
  providedIn: 'root'
})
export class TripService {

  baseUrl = 'http://localhost:8080/trips';

  constructor(private http: HttpClient) { }

  getTrips() {
    return this.http.get<any>(this.baseUrl, { withCredentials: true });
  }

  createTrip(trip: any) {
    return this.http.post(this.baseUrl, trip, { withCredentials: true });
  }

  getActiveTrips() {
    return this.http.get<any>(`${this.baseUrl}/activeTrips`, { withCredentials: true });
  }
  updateTrip(id: number, data: any) {
    return this.http.put(
      `${this.baseUrl}/${id}`,
      data,
      { withCredentials: true }
    );
  }

  deleteTrip(id: number) {
    return this.http.patch(
      `${this.baseUrl}/${id}`,
      {},
      { withCredentials: true }
    );
  }
  endTrip(id: number) {
    return this.http.patch(
      `${this.baseUrl}/${id}/end-trip`,
      {},
      { withCredentials: true }
    );
  }
}
