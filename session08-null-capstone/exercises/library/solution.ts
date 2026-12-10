// ---------- models ----------
type ItemStatus = "available" | "borrowed";

abstract class LibraryItem {
  status: ItemStatus = "available";

  constructor(
    public readonly id: number,
    public title: string,
  ) {}

  abstract checkoutDays(): number;

  describe(): string {
    return `#${this.id} "${this.title}" [${this.status}] — ${this.checkoutDays()} days`;
  }
}

class Book extends LibraryItem {
  constructor(
    id: number,
    title: string,
    public author: string,
  ) {
    super(id, title);
  }
  checkoutDays(): number {
    return 21;
  }
}

class Dvd extends LibraryItem {
  constructor(
    id: number,
    title: string,
    public minutes: number,
  ) {
    super(id, title);
  }
  checkoutDays(): number {
    return 7;
  }
}

// ---------- member (encapsulation) ----------
class Member {
  private borrowed: LibraryItem[] = [];
  private static readonly MAX_ITEMS = 3;

  constructor(
    public readonly id: number,
    public name: string,
  ) {}

  canBorrow(): boolean {
    return this.borrowed.length < Member.MAX_ITEMS;
  }

  take(item: LibraryItem): void {
    this.borrowed.push(item);
  }

  give(itemId: number): LibraryItem | undefined {
    const item = this.borrowed.find((i) => i.id === itemId);
    this.borrowed = this.borrowed.filter((i) => i.id !== itemId); // immutable style!
    return item;
  }

  get borrowedTitles(): string[] {
    return this.borrowed.map((i) => i.title);
  }
}

// ---------- library (generics + null safety) ----------
class Library {
  private items: LibraryItem[] = [];
  private members: Member[] = [];

  add(item: LibraryItem): void {
    this.items.push(item);
  }
  register(member: Member): void {
    this.members.push(member);
  }

  private findItem(id: number): LibraryItem | undefined {
    return this.items.find((i) => i.id === id);
  }
  private findMember(id: number): Member | undefined {
    return this.members.find((m) => m.id === id);
  }

  borrow(memberId: number, itemId: number): string {
    const member = this.findMember(memberId);
    const item = this.findItem(itemId);

    if (!member) return `Member ${memberId} not found`;
    if (!item) return `Item ${itemId} not found`;
    if (item.status === "borrowed")
      return `"${item.title}" is already borrowed`;
    if (!member.canBorrow()) return `${member.name} reached the 3-item limit`;

    item.status = "borrowed";
    member.take(item);
    return `${member.name} borrowed "${item.title}" for ${item.checkoutDays()} days`;
  }

  returnItem(memberId: number, itemId: number): string {
    const member = this.findMember(memberId);
    const item = member?.give(itemId); // optional chaining!
    if (!item) return `Nothing to return`;
    item.status = "available";
    return `${member?.name ?? "Someone"} returned "${item.title}"`;
  }

  catalog(): void {
    this.items.forEach((i) => console.log(i.describe()));
  }
}

// ---------- demo script ----------
const lib = new Library();
lib.add(new Book(1, "Clean Code", "Robert Martin"));
lib.add(new Book(2, "The Pragmatic Programmer", "Hunt & Thomas"));
lib.add(new Dvd(3, "Inception", 148));
lib.add(new Dvd(4, "Interstellar", 169));
lib.register(new Member(100, "John"));

console.log(lib.borrow(100, 1)); // John borrowed "Clean Code" for 21 days
console.log(lib.borrow(100, 3)); // John borrowed "Inception" for 7 days
console.log(lib.borrow(100, 1)); // "Clean Code" is already borrowed
console.log(lib.borrow(100, 4)); // John borrowed "Interstellar" for 7 days
console.log(lib.borrow(100, 2)); // John reached the 3-item limit
console.log(lib.borrow(999, 2)); // Member 999 not found
console.log(lib.returnItem(100, 3)); // John returned "Inception"
console.log(lib.borrow(100, 2)); // John borrowed "The Pragmatic Programmer" for 21 days
lib.catalog();
