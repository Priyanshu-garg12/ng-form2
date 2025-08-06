import { Routes } from '@angular/router';
import { FormComponent } from './form-component/form-component';
import { authguardGuard } from './commom/authguard-guard';
import { EmployeelistComponent } from './employeelist-component/employeelist-component';

export const routes: Routes = [
    { path: '', component: FormComponent },
   
    { path: 'employees/:id', component: EmployeelistComponent },
    { path: 'employees', component: EmployeelistComponent }
];
