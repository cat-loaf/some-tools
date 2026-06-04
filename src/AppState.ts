export interface AppState {
  counter: Counters[];
  alwaysOnTop: boolean;
}

export interface Counters {
  id: number;
  name: string;
  value: number;
}
