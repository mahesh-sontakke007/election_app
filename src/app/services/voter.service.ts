import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, from } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Voter } from '../models/voter';

@Injectable({ providedIn: 'root' })
export class VoterService {
    private url = './assets/voters.json';
    constructor(private http: HttpClient) { }

    getVoters(): Observable<Voter[]> {
        // Simple API-forwarding method: returns observable directly so callers can subscribe
        return this.http.get<Voter[]>(this.url);
    }

}
