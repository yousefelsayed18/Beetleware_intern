let x = 10;

function test() {
  console.log(x); // 10
}

function counter() {
  let count = 0;

  return function () {
    count++;
    console.log(count);
  };
}

const c = counter();
c();
c();
c();

function once(fn) {
  let done = false;

  return function () {
    if (!done) {
      done = true;
      return fn();
    }
  };
}

function hello() {
  console.log("Hello");
}

const runOnce = once(hello);
runOnce();
runOnce();
runOnce();



// counter function
function counter() {
  let count = 0;
  return function () {
    count++;
    console.log(count);
  };
}

// once function
function once(fn) {
  let done = false;
  return function () {
    if (!done) {
      done = true;
      return fn();
    }
  };
}

// memoize function
function memoize(fn) {
  const cache = {};
  return function (n) {
    if (cache[n]) return cache[n];
    const result = fn(n);
    cache[n] = result;
    return result;
  };
}


// ========== TESTING ==========

console.log("Testing counter:");
const z = counter();
c(); 
c();

console.log("Testing once:");
const j = once(() => console.log("Hello once!"));
runOnce();
runOnce();

console.log("Testing memoize:");
const memoSquare = memoize((x) => x * x);
console.log(memoSquare(4));
console.log(memoSquare(4)); // from cache
