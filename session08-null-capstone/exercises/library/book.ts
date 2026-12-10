import LibraryItem from "./library_item.js";

export default class Book extends LibraryItem {
  // was
  //     _id: number;
  //   title: string;
  author: string;

  constructor(id: number, title: string, author: string) {
    // was: super(); // missing: pass arguments to parent
    super(id, title);
    // was:
    // this._id = id;
    // this.title = title;
    this.author = author;
  }

  checkoutDays(): number {
    return 10;
  }

  describe(): string {
    return `Book: ID: ${this._id}, Title: ${this.title} by ${this.author}`;
  }
}
