import { Component } from '@angular/core';
import { ProductService } from '../service/product.service';

@Component({
  selector: 'app-manageproducts',
  templateUrl: './manageproducts.component.html',
  styleUrl: './manageproducts.component.css'
})
export class ManageproductsComponent {
  constructor(private service:ProductService){}
  laptops:any;
  result:any;
  deleteit(pid:any){
    this.result=this.service.deleteLaptops(pid);
    alert(this.result)
   
    }
    
    ngOnInit(){
    this.service.getLaptops().subscribe((data)=>{
      this.laptops=data;
        console.log(this.laptops)
  })
}
updated={
  productId:'',
    productName:'',
    productDescription:'',
    productPrice:'',
    productImage:'',
}
updatenow(product:any){
  this.updated={
    ...product
  }
}
submitproduct(){
  this.result=this.service.updateLaptop(this.updated);
    alert(this.result);

}
}
  
 
  