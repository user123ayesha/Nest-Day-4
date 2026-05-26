import { Routes } from '@angular/router';
import { Product } from './page/product/product';
import { About } from './page/about/about';
import { Home } from './page/home/home';
import { Contact } from './page/contact/contact';
import { Productdetails } from './page/productdetails/productdetails';

export const routes: Routes = [
     {
        path:"",component:Home
        },
        {
             path:"about",component:About
        },
         {
            path:"product",component:Product
         },
         {
           path:"contact",component:Contact
         },
         {
           path:"product-details/:id",component:Productdetails
         }

];