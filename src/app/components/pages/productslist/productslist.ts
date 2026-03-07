import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ProductsService } from '../../../services/products';
@Component({
  selector: 'app-productslist',
  standalone: true,
  imports: [CommonModule, FormsModule],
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

  constructor(private productService:ProductsService){}

  ngOnInit(){
    this.loadProducts()
  }

  loadProducts(){
    this.productService.getProducts()
    .subscribe(data=>{
      this.products = data
    })
  }

  addProduct(){

    this.productService.addProduct(this.productForm)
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

    this.productService.updateProduct(this.editingProduct.id,this.productForm)
    .subscribe(()=>{
      this.loadProducts()
      this.cancelEdit()
    })

  }

  deleteProduct(id:number){

    this.productService.deleteProduct(id)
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