import { Routes } from '@angular/router';
import { Login } from './auth/login/login';
import { Home } from './components/home/home/home';
import { Productslist } from './components/pages/productslist/productslist';
import { Myorder } from './components/pages/myorder/myorder';
import { Orderhistory } from './components/pages/orderhistory/orderhistory';


export const routes: Routes = [ { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'home',component: Home,
    children:[{ path:'', component:Productslist},
      { path: 'products', component: Productslist },
  { path: 'orders', component: Myorder },
  { path: 'history', component: Orderhistory}

    ],
  },
];
