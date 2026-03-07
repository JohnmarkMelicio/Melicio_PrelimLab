import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class OrdersService {

  private api = 'http://localhost:3000/orders';

  constructor(private http: HttpClient) {}

  getOrders(){
    return this.http.get<any[]>(this.api);
  }

  addOrder(order:any){
    return this.http.post(this.api, order);
  }

  updateOrder(id:number, order:any){
    return this.http.put(`${this.api}/${id}`, order);
  }

  deleteOrder(id:number){
    return this.http.delete(`${this.api}/${id}`);
  }

}