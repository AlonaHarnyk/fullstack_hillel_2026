// find
// const numbers = [1, 2, 3, 4, 5];

// const result = numbers.find((number, index, array) => {
//   return number > 3;
// });

// const result = numbers.find(number => number > 3);

// console.log(result);

// const result1 = numbers.find(number => number > 10);

// console.log(result1);

// filter
// const numbers = [1, 2, 3, 4, 5];

// const filteredArray = numbers.filter((number, index, array) => {
//   return number > 3;
// });

// const filteredArray = numbers.filter(number => number > 3);

// console.log(filteredArray);

// const filteredArray1 = numbers.filter(number => number > 10);

// console.log(filteredArray1);

const students = [
  {
    id: 'c1f3a1d2-91e2-4a5f-8b39-12ba4c0e1120',
    name: 'Mark Spencer',
    age: 20,
    email: 'mark.spencer@university.edu',
    faculty: 'Computer Science',
    isActive: true,
    courses: ['Algorithms', 'Math', 'Databases'],
    averageGrade: 3.6,
    hobbies: ['gaming', 'reading'],
    livesInDorm: false,
    balance: 320.5,
  },
  {
    id: 'a9e21c72-67b4-49fa-8d11-44d0d9a5e9a2',
    name: 'Anna Kovalenko',
    age: 19,
    email: 'anna.kovalenko@university.edu',
    faculty: 'History',
    isActive: true,
    courses: ['English Literature', 'Psychology'],
    averageGrade: 4.2,
    hobbies: ['reading', 'yoga', 'painting'],
    livesInDorm: true,
    balance: 150.0,
  },
  {
    id: 'f23be9d7-4b11-4af0-9de8-cbaa01f4cfe1',
    name: 'Nikita Orlov',
    age: 22,
    email: 'nikita.orlov@university.edu',
    faculty: 'Mechanical Engineering',
    isActive: false,
    courses: ['Thermodynamics', 'Mechanics', 'Physics'],
    averageGrade: 3.1,
    hobbies: ['cars', 'gym'],
    livesInDorm: true,
    balance: 80.75,
  },
  {
    id: 'd43fbc19-15d5-42b0-ad77-2f22e9559731',
    name: 'Sophia Müller',
    age: 21,
    email: 'sophia.muller@university.edu',
    faculty: 'History',
    isActive: true,
    courses: ['Design Basics', '3D Modeling', 'Art History'],
    averageGrade: 4.0,
    hobbies: ['sketching', 'photography', 'traveling'],
    livesInDorm: false,
    balance: 410.0,
  },
  {
    id: 'e8b7c720-9c32-4e96-bf2d-e24bd2daaa45',
    name: 'Liam Johnson',
    age: 22,
    email: 'liam.johnson@university.edu',
    faculty: 'Computer Science',
    isActive: false,
    courses: ['Marketing', 'Finance', 'Management'],
    averageGrade: 3.4,
    hobbies: ['gym', 'chess'],
    livesInDorm: false,
    balance: 95.2,
  },
  {
    id: '9e73cc24-31fc-47d8-bb3d-b7dc0b8c5ea9',
    name: 'Emily Carter',
    age: 20,
    email: 'emily.carter@university.edu',
    faculty: 'Biology',
    isActive: true,
    courses: ['Genetics', 'Chemistry', 'Ecology'],
    averageGrade: 4.5,
    hobbies: ['hiking', 'photography', 'reading'],
    livesInDorm: true,
    balance: 520.0,
  },
  {
    id: 'b71e4f52-7d0a-4b05-9e16-9542e0b73adb',
    name: 'Taras Melnyk',
    age: 22,
    email: 'taras.melnyk@university.edu',
    faculty: 'Computer Science',
    isActive: false,
    courses: ['Modern History', 'Sociology'],
    averageGrade: 3.2,
    hobbies: ['books', 'violin', 'reading'],
    livesInDorm: false,
    balance: 60.0,
  },
];

// const activeStudents1 = students.filter(({ isActive }) => isActive);
// console.log(activeStudents1);
// const names = activeStudents1.map(({ name }) => name);
// console.log(names);

// every;

// const result1 = students.every((student, index, array) => student.age > 20); // false
// const result1 = students.every(({ age }, index, array) => age > 20); // false
// console.log(result1);

// some

// const result2 = students.some(({ age }, index, array) => age > 20); // true
// console.log(result2);

// flatMap

// const courses = students.map(({ courses }) => courses);
// console.log(courses);

// const courses = students.flatMap(({ courses }, index, array) => courses);
// console.log(courses);

// flat (не перебираючий/функціональний)

// const arr = [1, 2, [2, 3, [4, 5, [6, 7, [8, 9]]]]];
// // console.log(arr.flat(4));
// console.log(arr.flat(Infinity));

// findIndex

// const arr1 = [1, 2, 3, 4, 5];

// const index = arr1.findIndex((num, index, array) => num > 3);
// console.log(index);

// sort (мутує)
// toSorted

// const nums = [26, 40, 59, 36, 10];

// console.log(nums.toSorted());

// const nums1 = [26, 3, 40, 59, 5, 36, 4, 10, 1];

// console.log(nums1.toSorted()); // [1, 10, 26, 3, 36, 4, 40, 5, 59]

// console.log(nums1.toSorted((a, b) => a - b)); // 1 -> 100
// console.log(nums1.toSorted((a, b) => b - a)); // 100 -> 1

// const words = [
//   'apple',
//   'cake',
//   'potato',
//   'tomato',
//   'cucumber',
//   'banana',
//   'cabbage',
// ];

// console.log(words.toSorted());

// const words1 = [
//   'apple',
//   'cake',
//   'Potato',
//   'tomato',
//   'Cucumber',
//   'banana',
//   'Cabbage',
// ];

// console.log(words1.toSorted()); // ['Cabbage', 'Cucumber', 'Potato', 'apple', 'banana', 'cake', 'tomato']

// console.log(letters1.toSorted((a, b) => a.localeCompare(b))); // a -> z
// console.log(letters1.toSorted((a, b) => b.localeCompare(a))); // z -> a

// console.log(students.toSorted((a, b) => a.age - b.age));
// console.log(students.toSorted((a, b) => a.name.localeCompare(b.name)));

// reduce

// const numbers = [2, 6, 3, 8, 30, 34, 25];

// console.log(numbers);

// const sum = numbers.reduce((acc, item, idx) => {
//   console.log(`Iteration # ${idx + 1}`);
//   console.log('acc', acc);
//   console.log('item', item);
//   const res = acc + item;
//   console.log('res', res);
//   return res;
// }, 0);

// console.log(sum);

// const activeStudents = students.reduce((acc, { isActive, name }) => {
//   if (isActive) {
//     acc.push(name);
//   }
//   return acc;
// }, []);

// console.log(activeStudents);

// const grouppedStudents = students.reduce(
//   (acc, { livesInDorm, name }) => {
//     if (livesInDorm) {
//       acc.dorm.push(name);
//     } else {
//       acc.notDorm.push(name);
//     }
//     return acc;
//   },
//   {
//     dorm: [],
//     notDorm: [],
//   }
// );

// console.log(grouppedStudents);

// const grouppedByFaculty = students.reduce((acc, item) => {
//   // console.log(item.faculty);
//   // console.log(acc[item.faculty]);

//   if (!acc[item.faculty]) {
//     acc[item.faculty] = [];
//   }

//   acc[item.faculty].push(item);

//   return acc;
// }, {});

// console.log(grouppedByFaculty);

// const filteredStudents = students.filter(item => item.isActive);
// const names = filteredStudents.map(item => item.name);
// const sortedNames = names.toSorted((a, b) => a.localeCompare(b));
// console.log(sortedNames);

// const sortedNames = students
//   .filter(item => item.isActive)
//   .map(item => item.name)
//   .toSorted((a, b) => a.localeCompare(b));

// console.log(sortedNames);

const hobbies = students.flatMap(item => item.hobbies);

console.log(hobbies);

const uniqueHobbies = hobbies.filter((item, idx) => {
  console.log(`Iteration # ${idx + 1}`);
  console.log(item);
  console.log(hobbies.indexOf(item));
  console.log(idx);
  return hobbies.indexOf(item) === idx;
});
console.log(uniqueHobbies);

const uniqueHobbies1 = students
  .flatMap(item => item.hobbies)
  .filter((item, idx, array) => {
    console.log(`Iteration # ${idx + 1}`);
    console.log(item);
    console.log(array.indexOf(item));
    console.log(idx);
    return array.indexOf(item) === idx;
  });

console.log(uniqueHobbies1);

// Data for homework

const employees = [
  {
    id: 1,
    name: 'Oliver James',
    age: 29,
    department: 'Development',
    isActive: true,
    projects: ['Website', 'Mobile App', 'API'],
    salary: 3500,
    skills: ['JavaScript', 'React', 'Node.js'],
    hobbies: ['football', 'reading'],
    worksRemotely: true,
    experience: 5,
  },
  {
    id: 2,
    name: 'Emma Wilson',
    age: 25,
    department: 'Design',
    isActive: true,
    projects: ['Mobile App', 'Brand Identity'],
    salary: 2800,
    skills: ['Figma', 'Photoshop'],
    hobbies: ['painting', 'photography', 'traveling'],
    worksRemotely: false,
    experience: 3,
  },
  {
    id: 3,
    name: 'Noah Brown',
    age: 34,
    department: 'Development',
    isActive: false,
    projects: ['API', 'CRM System', 'Website'],
    salary: 4200,
    skills: ['Python', 'SQL', 'Docker'],
    hobbies: ['gaming', 'chess'],
    worksRemotely: true,
    experience: 9,
  },
  {
    id: 4,
    name: 'Ava Taylor',
    age: 27,
    department: 'Marketing',
    isActive: true,
    projects: ['Brand Identity', 'Social Media'],
    salary: 3100,
    skills: ['SEO', 'Google Ads'],
    hobbies: ['reading', 'yoga'],
    worksRemotely: true,
    experience: 4,
  },
  {
    id: 5,
    name: 'Liam Martin',
    age: 31,
    department: 'Finance',
    isActive: true,
    projects: ['Budget Planning', 'CRM System'],
    salary: 3900,
    skills: ['Excel', 'Accounting'],
    hobbies: ['cycling', 'football'],
    worksRemotely: false,
    experience: 7,
  },
  {
    id: 6,
    name: 'Sophia White',
    age: 24,
    department: 'Design',
    isActive: false,
    projects: ['Website', 'Mobile App'],
    salary: 2500,
    skills: ['Figma', 'Illustrator'],
    hobbies: ['photography', 'drawing', 'reading'],
    worksRemotely: true,
    experience: 2,
  },
  {
    id: 7,
    name: 'Lucas Anderson',
    age: 28,
    department: 'Marketing',
    isActive: true,
    projects: ['Social Media', 'Email Campaign'],
    salary: 3300,
    skills: ['SEO', 'Analytics'],
    hobbies: ['gaming', 'traveling'],
    worksRemotely: false,
    experience: 5,
  },
  {
    id: 8,
    name: 'Mia Thompson',
    age: 32,
    department: 'Development',
    isActive: true,
    projects: ['API', 'CRM System'],
    salary: 4500,
    skills: ['JavaScript', 'TypeScript', 'React'],
    hobbies: ['yoga', 'reading', 'cycling'],
    worksRemotely: true,
    experience: 8,
  },
];
