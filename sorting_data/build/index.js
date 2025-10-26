"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class SortData {
    data;
    constructor(data) {
        this.data = data;
    }
    sort() {
        const { length } = this.data;
        for (let i = 0; i < length; i++) {
            for (let j = 0; j < length - i - 1; j++) {
                if (this.data instanceof Array) {
                    const arr = this.data;
                    const a = arr[j];
                    const b = arr[j + 1];
                    if (a > b) {
                        arr[j] = b;
                        arr[j + 1] = a;
                    }
                }
                else if (typeof this.data === "string") {
                }
            }
        }
    }
}
const dateArray = [
    new Date(2020, 1, 1),
    new Date(2035, 1, 1),
    new Date(2002, 1, 1),
];
const years = dateArray.map((date) => {
    return date.getFullYear();
});
const sortData = new SortData(years);
sortData.sort();
console.log(sortData.data);
//# sourceMappingURL=index.js.map