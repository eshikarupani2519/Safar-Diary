import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Expense {
  id?: number;
  title: string;
  amount: number;
  notes?: string;
  paidByUserId: number;
}

@Injectable({
  providedIn: 'root'
})
export class BudgetService {

  private baseUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  getExpenses(tripId: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/expenses/${tripId}`,{withCredentials:true});
  }

  addExpense(
    tripId: number,
    destinationId: number,
    expense: Expense
  ): Observable<any> {
    return this.http.post(
      `${this.baseUrl}/expenses/${tripId}/${destinationId}`,
      expense,{withCredentials:true}
    );
  }

  updateExpense(expense: Expense): Observable<any> {
    return this.http.put(
      `${this.baseUrl}/expenses/${expense.id}`,
      expense,{withCredentials:true}
    );
  }

  deleteExpense(id: number): Observable<any> {
    return this.http.delete(
      `${this.baseUrl}/expenses/${id}`,{withCredentials:true}
    );
  }

  getBalances(tripId: number): Observable<any> {
    return this.http.get(
      `${this.baseUrl}/trips/${tripId}/balances`,{withCredentials:true}
    );
  }
}