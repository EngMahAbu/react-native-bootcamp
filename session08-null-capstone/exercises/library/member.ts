import type LibraryItem from "./library_item.js";

export default class Member {
  constructor(
    readonly _id: number,
    public name: string,
    private _borrowedItems: LibraryItem[] = [],
  ) {}

  get borrowedItems(): LibraryItem[] {
    return this._borrowedItems;
  }

  borrow(item: LibraryItem): boolean {
    if (this._borrowedItems.length < 3) {
      this._borrowedItems.push(item);
      return true;
    } else {
      return false;
    }
  }

  //   return(item: LibraryItem): void {
  //     const index = this._borrowedItems.findIndex((i) => i._id === item._id);
  //     this._borrowedItems.splice(index, 1);
  //   }

  return(item: LibraryItem): void {
    const filteredItems = this._borrowedItems.filter((i) => i._id !== item._id);
    this._borrowedItems = filteredItems;
  }
}
