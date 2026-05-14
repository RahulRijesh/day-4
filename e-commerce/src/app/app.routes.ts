import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Products } from './products/products';
import { Contact } from './contact/contact';
import { Prod1 } from './prod1/prod1';
import { Items } from './items/items';

export const routes: Routes = [
    { path:'',component:Home},
    {path:'products',component:Products},
    { path:'contact',component:Contact},
    {path:'items',component:Items}
];
