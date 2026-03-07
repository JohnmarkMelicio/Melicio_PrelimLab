import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class HistoryService {

  private api = 'http://localhost:3000/history';

  constructor(private http: HttpClient) {}

  getHistory(){
    return this.http.get<any[]>(this.api);
  }

  addHistory(history:any){
    return this.http.post(this.api, history);
  }

  updateHistory(id:number, history:any){
    return this.http.put(`${this.api}/${id}`, history);
  }

  deleteHistory(id:number){
    return this.http.delete(`${this.api}/${id}`);
  }

}