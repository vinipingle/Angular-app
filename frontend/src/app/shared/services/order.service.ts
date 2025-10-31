import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  private apiUrl = 'http://localhost:9090/api/orders'; // change to your API endpoint

  constructor(private http: HttpClient) {}

  // Fetch all orders of the user
  getOrders(): Observable<any> {
    return this.http.get(`${this.apiUrl}/my-orders`);
  }

  // Fetch specific order by ID
  getOrderById(id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`);
  }

  // Place a new order
  placeOrder(orderData: any): Observable<any> {
    return this.http.post(this.apiUrl, orderData);
  }

}
