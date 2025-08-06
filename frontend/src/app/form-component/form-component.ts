import { Component, OnInit, AfterViewInit, inject } from '@angular/core';
import { NgIf } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { NgSelectModule } from '@ng-select/ng-select';
import { NgxMaskDirective } from 'ngx-mask';
import { backendapi } from '../common/middlewareapi';

@Component({
  selector: 'app-form-component',
  templateUrl: './form-component.html',
  styleUrl: './form-component.scss',
  standalone: true,
  imports: [ FormsModule, RouterLink, NgIf, NgSelectModule, NgxMaskDirective ],
  providers: [backendapi],
})
export class FormComponent implements OnInit, AfterViewInit {
  backendapi = inject(backendapi);

  departments = [
    { id: 1, name: 'Human Resources' },
    { id: 2, name: 'Development' },
    { id: 3, name: 'Sales' },
    { id: 4, name: 'Marketing' },
  ];

  employee = {
    name: '',
    phoneno: '',
    email: '',
    address: '',
    department: '',
  };

  showModal = false;
  showErrors = false;

  constructor( private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      if (params['edit'] === 'true') {
        this.employee = {
          name: params['name'] || '',
          phoneno: params['phoneno'] || '',
          email: params['email'] || '',
          address: params['address'] || '',
          department: params['department'] || '',
        };
      }
    });
  }

  handlesubmit(form: NgForm) {
    if (form.invalid) {
      this.showErrors = true;
      return;
    }

    this.showErrors = false;

    this.backendapi.addemployee(this.employee)
      .then(() => {
        this.showModal = true;
        this.resetForm();
      })
      .catch(error => console.error('Error:', error));
  }

  closeModal() {
    this.showModal = false;
  }

  resetForm() {
    this.employee = {
      name: '',
      phoneno: '',
      email: '',
      address: '',
      department: '',
    };
    this.showErrors = false;
  }

  ngAfterViewInit() {
    const input = document.getElementById('autocomplete') as HTMLInputElement;
    const autocomplete = new google.maps.places.Autocomplete(input, {
      componentRestrictions: { country: 'in' }, // Customize country code
    });

    autocomplete.addListener('place_changed', () => {
      const place = autocomplete.getPlace();
      this.employee.address = place?.formatted_address || '';
    });
  }
}
