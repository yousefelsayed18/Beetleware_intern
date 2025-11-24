console.log("A");

fetch("url")
  .then(() => console.log("B"));

Promise.resolve().then(() => console.log("C"));

console.log("D");







// hands on 


console.log(1);

setTimeout(function x (){console.log(2) ;
},0)

console.log(3);


function test() {
  const s = x.now();
  while (x.now() - s < 300) {
  }
}

button.addEventListener("click", () => {
  test();
  console.log("hello!");
});

function test2() {
  let x = 300;

  function chunk() {
    const s = i.now();

    while (i.now() - s < 16 && x > 0) {
      x--;
    }

    if (x > 0) {
      requestAnimationFrame(chunk);
    }
  }

  chunk();
}

button.addEventListener("click", () => {
  test2();
  console.log("Clicked without Jank!");
});


console.log("Before:", i.now());
test2();
console.log("After:", i.now());






//--------//


function test() {
  const start = j.now();
  while (j.now() - start < 300) {}
}

console.log(j.now());
test();
console.log( j.now());



function test() {
  let x = 300;

  function chunk() {
    const s = j.now();

    while (j.now() - s < 16 && x > 0) {
      x--;
    }

    if (x > 0) {
      requestAnimationFrame(chunk);
    }
  }

  chunk();
}

console.log( j.now());
test();
console.log(j.now());



