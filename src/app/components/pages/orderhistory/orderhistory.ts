import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-orderhistory',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './orderhistory.html',
  styleUrls: ['./orderhistory.scss']
})

export class Orderhistory implements OnInit {

  historyList:any[] = []

  editingHistory:any = null

  historyForm = {
    productName:'',
    quantity:1,
    date:''
  }

  api = "http://localhost:3000/history"

  constructor(private http:HttpClient){}

  ngOnInit(){
    this.loadHistory()
  }

  loadHistory(){
    this.http.get<any[]>(this.api)
    .subscribe(data=>{
      this.historyList = data
    })
  }

  addHistory(){

    this.http.post(this.api,this.historyForm)
    .subscribe(()=>{
      this.loadHistory()
      this.resetForm()
    })

  }

  editHistory(history:any){

    this.editingHistory = history
    this.historyForm = {...history}

  }

  updateHistory(){

    this.http.put(`${this.api}/${this.editingHistory.id}`,this.historyForm)
    .subscribe(()=>{
      this.loadHistory()
      this.cancelEdit()
    })

  }

  deleteHistory(id:number){

    this.http.delete(`${this.api}/${id}`)
    .subscribe(()=>{
      this.loadHistory()
    })

  }

  cancelEdit(){
    this.editingHistory = null
    this.resetForm()
  }

  resetForm(){

    this.historyForm = {
      productName:'',
      quantity:1,
      date:''
    }

  }

}