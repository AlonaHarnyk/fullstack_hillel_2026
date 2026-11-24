//  ❗️❗️❗️ Arrays []

// const a = 5;

// const numbers = [1, 2, 3];

// const array = [1, 2, 3, 'a', 'b', true, [1, 2], a];

// console.log(array.length);

// console.log(array[5]);

// array[5] = 10;

// console.log(array);

// for (let i = 0; i < array.length; i += 1) {
//   console.log(array[i]);
// }

// for (const item of array) {
//   console.log(item);
// //   if (item === 'a') {
// //     break;
// //   }
// }

// const b = 5;
// const c = 5;
// console.log(b === c); // true
// const d = b;
// console.log(d === b); // true

// const arr1 = [1, 2, 3];
// const arr2 = [1, 2, 3];
// console.log(arr1 === arr2); // false
// console.log([1, 2, 3] === [1, 2, 3]); // false
// const arr3 = arr1;
// console.log(arr3 === arr1); // true

// arr1[0] = 10;
// console.log(arr1); // [10, 2, 3]
// console.log(arr3); // [10, 2, 3]

// arr3[2] = 5;

// console.log(arr1); // [10, 2, 5]

// arr1.length = 0;

// console.log(arr1); // []
// console.log(arr3); // []

// arr1[5] = 100;

// console.log(arr1);

// for (let item of arr1) {
//   console.log(item);
// }
// console.log(arr1[0]); // undefined
// console.log(arr1[200]); // undefined

// let arr4 = [1, 3, 5];
// let arr5 = arr4;

// arr4 = [4, 5, 6];

// console.log(arr4); // [4, 5, 6];
// console.log(arr5); // [1, 3, 5];

// console.log(arr4 == arr5); // false;

// arr5 = arr4;

// console.log(arr4); // [4, 5, 6];
// console.log(arr5); // [4, 5, 6];

// const e = [1, 2, [3, 4]];
// const f = [1, 2, [3, 4]];

// console.log(e === f); // false;

// console.log(e[0] === f[0]); // true;
// console.log(e[2] === f[2]); // false;

// console.log(e[2][0]); // 3;

// ❗️❗️❗️ String method

// split

// const string = 't-e-s-t';
// console.log(string.split('-')); // ['t', 'e', 's', 't']

// const string2 = 'test';
// console.log(string2.split('')); // ['t', 'e', 's', 't']

// const string3 =
//   'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Recusandae!';
// console.log(string3.split(' ')); // ['Lorem', 'ipsum', 'dolor', 'sit', 'amet,', 'consectetur', 'adipisicing', 'elit.', 'Recusandae!']

// ❗️❗️❗️ Array methods

// const arr = [1, 2, 3];

// console.log(typeof arr); // object;

// console.log(Array.isArray(arr)); // true;

// const arr1 = ['a', 'b', 'c'];

// join

// console.log(arr1.join('')); // 'abc'
// console.log(arr1.join('-')); // 'a-b-c'
// console.log(arr1.join('*')); // 'a*b*c'

// includes
// console.log(arr1.includes('a')); // true
// console.log(arr1.includes('y')); // false

// // indexOf
// console.log(arr1.indexOf('a')); // 0
// console.log(arr1.indexOf('y')); // -1

// const arr2 = [];

// // // push
// console.log(arr2.push(0)); // 1 (length)
// // // console.log(arr2);
// const length = arr2.push(1, 2, 3);
// // // console.log(arr2); // [0, 1, 2, 3]
// // // console.log(length); // 4

// // // pop;
// const elem = arr2.pop();
// // // console.log(arr2); // [0, 1, 2]
// // // console.log(elem); // 3

// // // unshift
// const length1 = arr2.unshift(5, 6, 7);
// // // console.log(arr2); // [5, 6, 7, 0, 1, 2]
// // // console.log(length1); // 6

// // // shift
// const elem1 = arr2.shift();
// // console.log(arr2); // [6, 7, 0, 1, 2]
// // console.log(elem1); // 5

// // slice
// const arr3 = arr2.slice(0, 2);
// console.log(arr2); // [6, 7, 0, 1, 2]
// console.log(arr3); // [6, 7]

// splice
// const arr4 = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// const deleted = arr4.splice(5, 2);
// console.log(arr4); // [1, 2, 3, 4, 5, 8, 9]
// console.log(deleted); // [6, 7]

// const arr5 = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// const deleted1 = arr5.splice(5, 0, 11, 12, 13, 14, 15);
// console.log(arr5); // [1, 2, 3, 4, 5, 11, 12, 13, 14, 15, 6, 7, 8, 9]
// console.log(deleted1); // []

// const arr6 = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// const deleted2 = arr6.splice(5, 2, 11, 12);
// console.log(arr6); //[1, 2, 3, 4, 5, 11, 12, 8, 9]
// console.log(deleted2); //[6, 7]
