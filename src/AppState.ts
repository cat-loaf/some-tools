export class AppState {
  public counter: Counter[];
  public alwaysOnTop: boolean;

  constructor(counters: Counter[] = [], alwaysOnTop: boolean = true) {
    this.counter = counters;
    this.alwaysOnTop = alwaysOnTop;
  }
}

export class Counter {
  public id: string;
  public name: string;
  public value: number;
  constructor(
    name: string,
    value: number,
  ) {
    this.id = crypto.randomUUID();
    this.name = name;
    this.value = value;
  }
}



