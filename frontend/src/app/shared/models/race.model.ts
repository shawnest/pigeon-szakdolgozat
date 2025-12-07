export interface Race {
  id: number;
  location: string;
  distance: number;
  liberationDateTime: string;
  createdAt: string;
}

export interface RaceEntry {
  id: number;
  raceId: number;
  pigeonId: number;
  ringNumber: string;
  color: string;
  sex: 'MALE' | 'FEMALE';
  username: string;
  enteredAt: string;
  position?: number;
  score?: number;
}

export interface RaceWithEntries extends Race {
  entries: RaceEntry[];
  entryCount: number;
}
