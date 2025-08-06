import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule, NgIf } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { backendapi } from '../common/middlewareapi';
import { FormsModule } from '@angular/forms';
import { EmployeeSearchPipe } from '../common/serach-pipe-pipe';

@Component({
  selector: 'app-employeelist-component',
  imports: [CommonModule, RouterLink, FormsModule, EmployeeSearchPipe, NgIf],
  providers: [backendapi],
  templateUrl: './employeelist-component.html',
  styleUrl: './employeelist-component.scss',
})
export class EmployeelistComponent implements OnInit {
  searchvalue: any;
// employeeSearch: any;
  constructor(private http: HttpClient, private router: Router) {}

  employees: any[] = [];
  backendapi = inject(backendapi);
  iseditmode = false;


  ngOnInit(): void {
    this.fetchEmployees();
  }

  fetchEmployees() {
    this.backendapi
      .getEmployeeList()
      .toPromise()
      .then((data: any) => {
        this.employees = data;
      })
      .catch((error) => {
        console.error('Error fetching employees:', error);
      });
  }

  updateEmployee(index: number) {
    const employee = this.employees[index];
    this.router.navigate(['/'], {
      queryParams: {
        edit: 'true',
        index: index,
        name: employee.name,
        phoneno: employee.phone,
        email: employee.email,
        address: employee.address,
        department: employee.department,
      },
    });
    this.deleteEmployee(index);
  }

  deleteEmployee(index: number) {
    this.backendapi
      .deleteemployee(index)
      .then((response) => {
        console.log('Employee deleted successfully:', response);
        this.fetchEmployees();
      })
      .catch((error) => {
        console.error('Error deleting employee:', error);
      });
  }
}
