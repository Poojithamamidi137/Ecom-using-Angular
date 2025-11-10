import { Component } from '@angular/core';
import { OrdersService } from '../services/orders.service';

@Component({
  selector: 'app-allorders',
  templateUrl: './allorders.component.html',
  styleUrl: './allorders.component.css'
})
export class AllordersComponent {
  constructor(private order: OrdersService) { }
  list: any;
  ngOnInit() {
    this.order.getAllOrders().subscribe((data) => {
      this.list = data;

    })

  }

}


