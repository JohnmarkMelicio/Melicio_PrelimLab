import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  private api = 'http://localhost:3000/products';

  constructor(private http: HttpClient) {}

  getProducts(): Observable<any[]> {
    return this.http.get<any[]>(this.api);
  }

  addProduct(product:any){
    return this.http.post(this.api, product);
  }

  updateProduct(id:number, product:any){
    return this.http.put(`${this.api}/${id}`, product);
  }

  deleteProduct(id:number){
    return this.http.delete(`${this.api}/${id}`);
  }

}