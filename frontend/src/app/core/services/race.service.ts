import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Race } from '../../shared/models/race.model';

export interface CreateRaceEntryRequest {
  raceId: number;
  pigeonId: number;
}

export interface RaceEntry {
  id: number;
  raceId: number;
  pigeonId: number;
  ringNumber: string;
  color: string;
  sex: string;
  username: string;
  enteredAt: string;
  position?: number;
  score?: number;
}

@Injectable({
  providedIn: 'root'
})
export class RaceService {
  private apiUrl = `${environment.apiUrl}/races`;
  private entriesUrl = `${environment.apiUrl}/races/entries`;

  constructor(private http: HttpClient) { }

  getAllRaces(): Observable<Race[]> {
    return this.http.get<Race[]>(this.apiUrl);
  }

  getUpcomingRaces(): Observable<Race[]> {
    return this.http.get<Race[]>(`${this.apiUrl}/upcoming`);
  }

  getRaceById(id: number): Observable<Race> {
    return this.http.get<Race>(`${this.apiUrl}/${id}`);
  }

  getRaceEntries(raceId: number): Observable<any[]> {
    return this.http.get<any[]>(`${environment.apiUrl}/races/entries/race/${raceId}`);
  }

  getRaceEntryCount(raceId: number): Observable<number> {
    return this.http.get<number>(`${environment.apiUrl}/races/entries/race/${raceId}/count`);
  }

  finalizeRace(raceId: number): Observable<void> {
    return this.http.post<void>(`${this.entriesUrl}/${raceId}/finalize`, {});
  }

  createEntry(request: CreateRaceEntryRequest): Observable<RaceEntry> {
    return this.http.post<RaceEntry>(this.entriesUrl, request);
  }

  getMyEntries(): Observable<RaceEntry[]> {
    return this.http.get<RaceEntry[]>(`${this.entriesUrl}/my-entries`);
  }

  withdrawEntry(raceId: number, pigeonId: number): Observable<void> {
    return this.http.delete<void>(`${this.entriesUrl}/${raceId}/${pigeonId}`);
  }
}
