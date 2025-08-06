import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'employeeSearch',
})
export class EmployeeSearchPipe implements PipeTransform {

  transform(employees: any[], searchTerm: string): any[] {
    if (!employees || !searchTerm || employees.length === 0 || searchTerm.trim() === '') {
      return employees;
    }

    return employees.filter(employee =>
      employee.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.department?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }
}
