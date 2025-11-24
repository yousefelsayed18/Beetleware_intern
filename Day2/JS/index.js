const numbers = [1, 2, 3, 4, 5];

const x = numbers.map((n) => n * 2);

const y = numbers.filter((n) => n % 2 === 0);

const z = numbers.reduce((acc, cur) => acc + cur, 0);

console.log(x, y, z);

const user = {
  name: "yousef",
  age: 22,
};

const job = {
  title: "frontend",
  age: 30,
};

const merged = {
  ...user,
  ...job,
};

console.log(merged);

function myMap(array, callback) {
  const result = [];
  for (let i = 0; i < array.length; i++) {
    result.push(callback(array[i], i, array));
  }
  return result;
}

function safeMerge(obj1, obj2) {
  return {...obj1, ...obj2,};
}
