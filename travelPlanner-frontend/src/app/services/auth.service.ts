import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private baseUrl = "http://localhost:8080/api/auth";

  constructor(private http: HttpClient) {}

  register(data:any): Observable<any> {

    return this.http.post(`${this.baseUrl}/register`, data);

  }
  login(email: string, password: string) {

  const body = new URLSearchParams();
  body.set("email", email);
  body.set("password", password);

  return this.http.post(
    "http://localhost:8080/api/auth/login",   // ⭐ correct endpoint
    body.toString(),
    {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      withCredentials: true
    }
  );
}
api="http://localhost:8080/api/auth";

  

  getCurrentUser(){
    return this.http.get(`${this.api}/me`);
  }


}