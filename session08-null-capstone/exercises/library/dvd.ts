import LibraryItem from "./library_item.js";

export default class Dvd extends LibraryItem {
  length: number; // in minutes

  constructor(id: number, title: string, length: number) {
    super(id, title);
    this.length = length;
  }

  checkoutDays(): number {
    return 3;
  }

  describe(): string {
    return `DVD: ID: ${this._id}, Title: ${this.title} Length: ${this.length}`;
  }
}
