import { Routes } from '@angular/router';
import { Grid } from './grid/grid';
import { Contact } from './contact/contact';
import { Carousel } from './carousel/carousel';
import { Card } from './card/card';
import { Product } from './product/product';
import { Detail } from './details/details';

export const routes: Routes = [
    {
        path:'',component:Carousel
    },
    {
        path:'about',component:Grid
    },
    {
        path:'contact',component:Contact
    },
    {
        path:'product',component:Product
    },
    {
        path:'details/:id',component:Detail
    }
];
