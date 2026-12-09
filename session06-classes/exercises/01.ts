class Counter {
  // private _count: number;

  // constructor(count: number) {
  //     this._count = count;
  // }

  // shorthand
  constructor(private _count: number) {}

  get value(): number {
    return this._count;
  }

  // defalut general setter
  //   set count(count: number) {
  //     if (count < 0) throw new Error("Cannot go below zero!");
  //     this._count = count;
  //   }

  increment(): void {
    this._count++;
  }

  decrement(): void {
    if (this._count === 0) return;

    this._count--;
  }
}


// driver
const c = new Counter(0);
c.increment(); c.increment(); c.decrement(); c.decrement(); c.decrement();
console.log(c.value); // 0 — never negative
