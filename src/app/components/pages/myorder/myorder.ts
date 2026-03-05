import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-myorder',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './myorder.html',
  styleUrls: ['./myorder.scss']
})

export class Myorder implements OnInit {

  orders:any[] = []

  editingOrder:any = null

  orderForm = {
    productName:'',
    quantity:1,
    status:'Pending'
  }

  api = "http://localhost:3000/orders"

  constructor(private http:HttpClient){}

  ngOnInit(){
    this.loadOrders()
  }

  loadOrders(){
    this.http.get<any[]>(this.api)
    .subscribe(data=>{
      this.orders = data
    })
  }

  addOrder(){

    this.http.post(this.api,this.orderForm)
    .subscribe(()=>{
      this.loadOrders()
      this.resetForm()
    })

  }

  editOrder(order:any){

    this.editingOrder = order
    this.orderForm = {...order}

  }

  updateOrder(){

    this.http.put(`${this.api}/${this.editingOrder.id}`,this.orderForm)
    .subscribe(()=>{
      this.loadOrders()
      this.cancelEdit()
    })

  }

  deleteOrder(id:number){

    this.http.delete(`${this.api}/${id}`)
    .subscribe(()=>{
      this.loadOrders()
    })

  }

  cancelEdit(){
    this.editingOrder = null
    this.resetForm()
  }

  resetForm(){

    this.orderForm = {
      productName:'',
      quantity:1,
      status:'Pending'
    }

  }

}