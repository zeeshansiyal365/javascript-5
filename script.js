let button = document.querySelector(".btn");
let input = document.querySelector(".input");
button.addEventListener("click" , () => {
    let result = eval(input.value);
    console.log(result)
});

console.log("arthmatic operators");

let a = 5;
let b = 9;

console.log(a + b);
console.log("ASSIGNMENT OPERATOR");
let c = 5;
c +=5;
console.log(c);


console.log("logical operator");
let x = 5;
let y = 8;
console.log(x > y)



