import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-productslist',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './productslist.html',
  styleUrls: ['./productslist.scss']
})

export class Productslist implements OnInit {

  products:any[] = []

  editingProduct:any = null

  productForm = {
    name:'',
    price:0,
    description:''
  }

  api = "http://localhost:3000/products"

  constructor(private http:HttpClient){}

  ngOnInit(){
    this.loadProducts()
  }

  loadProducts(){
    this.http.get<any[]>(this.api)
    .subscribe(data=>{
      this.products = data
    })
  }

  addProduct(){

    this.http.post(this.api,this.productForm)
    .subscribe(()=>{
      this.loadProducts()
      this.resetForm()
    })

  }

  editProduct(product:any){

    this.editingProduct = product
    this.productForm = {...product}

  }

  updateProduct(){

    this.http.put(`${this.api}/${this.editingProduct.id}`,this.productForm)
    .subscribe(()=>{
      this.loadProducts()
      this.cancelEdit()
    })

  }

  deleteProduct(id:number){

    this.http.delete(`${this.api}/${id}`)
    .subscribe(()=>{
      this.loadProducts()
    })

  }

  cancelEdit(){
    this.editingProduct = null
    this.resetForm()
  }

  resetForm(){

    this.productForm = {
      name:'',
      price:0,
      description:''
    }

  }

}