import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './login/login.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AddproductsComponent } from './addproducts/addproducts.component';
import { ViewproductsComponent } from './viewproducts/viewproducts.component';
import { ManageproductsComponent } from './manageproducts/manageproducts.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { CartComponent } from './user/cart/cart.component';
import { UserdashboardComponent } from './user/userdashboard/userdashboard.component';
import { ProductsComponent } from './user/products/products.component';
import { WishlistComponent } from './user/wishlist/wishlist.component';
import { DetailsComponent } from './user/details/details.component';
import { OrdersComponent } from './user/orders/orders.component';
import { AllordersComponent } from './allorders/allorders.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    DashboardComponent,
    AddproductsComponent,
    ViewproductsComponent,
    ManageproductsComponent,
    CartComponent,
    UserdashboardComponent,
    ProductsComponent,
    WishlistComponent,
    DetailsComponent,
    OrdersComponent,
    AllordersComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
