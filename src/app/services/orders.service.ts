import { Injectable } from '@angular/core';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OrdersService {
  getordersbyId:any;


  constructor() { }
  orders:any[]=[];
  placeorder(obj:any){
    this.orders.push(obj);
  }
  getAllOrders(){
    return of(this.orders);
  }
  getOrdersByUsername(username:any){
      return of( this.orders.filter(e=>e.username==username));
  }
}




