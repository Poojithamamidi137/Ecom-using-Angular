import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AddproductsComponent } from './addproducts/addproducts.component';
import { ViewproductsComponent } from './viewproducts/viewproducts.component';
import { ManageproductsComponent } from './manageproducts/manageproducts.component';
import { UserdashboardComponent } from './user/userdashboard/userdashboard.component';
import { CartComponent } from './user/cart/cart.component';
import { WishlistComponent } from './user/wishlist/wishlist.component';
import { OrdersComponent } from './user/orders/orders.component';
import { DetailsComponent } from './user/details/details.component';
import { ProductsComponent } from './user/products/products.component';
import { AllordersComponent } from './allorders/allorders.component';

const routes: Routes = [
  {path:'',component:LoginComponent},
  {path:'user',component:UserdashboardComponent,
    children:[
      {path:'view',component:ProductsComponent},
      {path:'cart',component:CartComponent},
      {path:'wishlist',component:WishlistComponent},
      {path:'orders',component:OrdersComponent},
      {path:'details/:pid',component:DetailsComponent}
    ]
  },
  {path:'admin',component:DashboardComponent,
  children:[
    {path:'add',component:AddproductsComponent},
    {path:'view',component:ViewproductsComponent},
    {path:'manage',component:ManageproductsComponent},
    {path:'allorders',component:AllordersComponent}
  ]
  
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
