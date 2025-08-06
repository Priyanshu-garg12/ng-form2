import {
  HttpClient,
  HttpErrorResponse,
  HttpHeaders,
} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { catchError } from 'rxjs/operators';
// import { isNullOrUndefined } from 'util';

@Injectable()
export class HttpServiceRequests<TResource extends any> {
  headers = new HttpHeaders({
    'Content-Type': 'application/json',
    Accept: 'application/json',
  });
  baseurl = 'http://localhost:5000/api/';

  constructor(public http: HttpClient) { }

  get(apiUri: string): Observable<void | TResource> {
    let access_token = localStorage.getItem('access_token');
    let headers = this.headers;

    return this.http
      .get(`${this.baseurl}${apiUri}`, { headers: headers })
      .pipe(catchError(this.handleError));
  }

  post(apiUri: string, resource: TResource): Promise<any> {
    let access_token = localStorage.getItem('access_token');
    let headers = this.headers;

    return this.http
      .post(`${this.baseurl}${apiUri}`, resource, { headers: headers })
      .toPromise()
      .then((response) => {
        return response;
      })
      .catch(this.handleError);
  }

  put(apiUri: string, resource: TResource): Promise<void | TResource> {
    let access_token = localStorage.getItem('access_token');
    let headers = this.headers;

    return this.http
      .put(`${this.baseurl}${apiUri}`, resource, { headers: headers })
      .toPromise()
      .then((response) => {
        return response;
      })
      .catch(this.handleError);
  }

  delete(apiUri: string, id: any): Promise<void | TResource> {
    let access_token = localStorage.getItem('access_token');
    let headers = this.headers;

    return this.http
      .delete(`${this.baseurl}${apiUri}`, { headers: headers })
      .toPromise()
      .then((response) => {
        return response;
      })
      .catch(this.handleError);
  }

  private handleError(error: HttpErrorResponse): Promise<any> {
    return Promise.reject(error.error);
  }
}
