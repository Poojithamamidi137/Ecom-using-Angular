import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import { product } from '../service/product';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {

 
  constructor() { }
    productlist:product[]=[
      {
        productId:'1',
        productName:"Dell",
        productDescription:"Gaming Laptop",
        productPrice:'50000',
        productImage:"https://m.media-amazon.com/images/I/61ooBHpaluL._UF1000,1000_QL80_.jpg"
      },
      {
        productId:'2',
        productName:"HP",
        productDescription:"Gaming Laptop",
        productPrice:'60000',
        productImage:"https://www.designinfo.in/wp-content/uploads/2023/10/HP-Laptop-15-12th-Gen-i5-1235U.webp"
      },
      {
        productId:'3',
        productName:"Lenovo",
        productDescription:"Gaming Laptop",
        productPrice:'50000',
        productImage:"https://p1-ofp.static.pub//fes/cms/2025/08/07/3kpj6w68xpjbk0s5x0vlii53h8zph7362628.png"
      },
      {
        productId:'4',
        productName:"Acer",
        productDescription:"Gaming Laptop",
        productPrice:'50000',
        productImage:"https://rukminim2.flixcart.com/image/480/640/xif0q/computer/r/y/f/a324-51-thin-and-light-laptop-acer-original-imah4fuyeryez9yq.jpeg?q=90"
      }
    
    ]
    getLaptops(){
      return of(this.productlist);
    }
      getLaptopById(pid:any){
      return this.productlist.find(i=>i.productId==pid);
    }
  
    addLaptops(laptop:any){
      this.productlist.push(laptop);
      return "product added successfully"
    }
  
  
  deleteLaptops(pid:any){
    const index=this.productlist.findIndex(i=>i.productId==pid);
    if(index==-1){
      return "product not found"
    }
    else{
      this.productlist.splice(index,1);
      return "product deleted"
  
    }
  }
  updateLaptop(updated:any){
    const index=this.productlist.findIndex(i=>i.productId=updated.productId);
    this.productlist.splice(index,1,updated);
    return "product updated!.."
  }
  }
  
  
  

