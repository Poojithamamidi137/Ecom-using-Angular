import { Component } from '@angular/core';
import { ProductService } from '../service/product.service';

@Component({
  selector: 'app-viewproducts',
  templateUrl: './viewproducts.component.html',
  styleUrl: './viewproducts.component.css'
})
export class ViewproductsComponent {
  laptops:any;
  constructor(private service:ProductService ){}
  ngOnInit(){
    this.service.getLaptops().subscribe((data)=>{
      this.laptops=data;
        console.log(this.laptops)
    })
  }

}

