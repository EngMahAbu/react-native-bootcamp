export default abstract class LibraryItem {
  // was:
  // abstract readonly _id: number;
  // abstract title: string;
  // missing: abstract
  readonly _id: number;
  title: string;

  // was: missing
  constructor(id: number, title: string) {
    this._id = id;
    this.title = title;
  }

  abstract checkoutDays(): number;

  describe(): string {
    return `Library Item: ID: ${this._id}, Title: ${this.title}`;
  }
}
