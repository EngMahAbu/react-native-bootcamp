import Book from "./book.js";
import Dvd from "./dvd.js";
import LibraryItem from "./library_item.js";
import Member from "./member.js";

class Library {
  items?: LibraryItem[];
  members?: Member[];

  constructor(items: LibraryItem[], members: Member[]) {
    this.items = items;
    this.members = members;
  }

  // missing
  add(item: LibraryItem) {
    this.items?.push(item);
  }

  // missing
  register(member: Member) {
    this.members?.push(member);
  }

  borrow(member: Member, item: LibraryItem) {
    const borrowed = member.borrow(item);
    console.log(
      `${borrowed ? "Borrowed Successfully!" : "Can't borrow more than 3 Items."}`,
    );
  }

  return(member: Member, item: LibraryItem): string {
    member.return(item);
    return "Returned Successfully!";
    // some messages and checks
  }
}

// driver
const lib = new Library([], []);
const testItem1 = new Book(1, "Clean Code", "Robert Martin");
lib.add(testItem1);
lib.add(new Book(2, "The Pragmatic Programmer", "Hunt & Thomas"));
const testItem3 = new Dvd(3, "Inception", 148);
lib.add(testItem3);
lib.add(new Dvd(4, "Interstellar", 169));
const testMember = new Member(100, "John");
lib.register(testMember);

console.log(lib.borrow(testMember, testItem1)); // John borrowed "Clean Code" for 21 days
console.log(lib.borrow(testMember, testItem3)); // John borrowed "Inception" for 7 days
// console.log(lib.borrow(testMember, 1)); // "Clean Code" is already borrowed
// console.log(lib.borrow(testMember, 4)); // John borrowed "Interstellar" for 7 days
// console.log(lib.borrow(testMember, 2)); // John reached the 3-item limit
// console.log(lib.borrow(999, 2)); // Member 999 not found
console.log(lib.return(testMember, testItem3)); // John returned "Inception"
// console.log(lib.borrow(testMember, 2)); // John borrowed "The Pragmatic Programmer" for 21 days
// lib.catalog();

// output: search about these undefined outputs
// Borrowed Successfully!
// undefined
// Borrowed Successfully!
// undefined
// Returned Successfully!
