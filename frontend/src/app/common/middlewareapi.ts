import { inject, Injectable } from "@angular/core";
import { HttpServiceRequests } from "./commonservice";
import { HttpClient } from "@angular/common/http";

@Injectable()
export class backendapi extends HttpServiceRequests<any> {
    constructor(
        public override http: HttpClient,
    ) {
        super(http);
    }
    getEmployeeList() {
        return this.get('employees');
    }
    addemployee(data: any) {
        return this.post('newemployee', data);
    }
    deleteemployee(id: number ) {
        return this.delete(`employees/${id}`, id);
    }
}