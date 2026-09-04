/*
Create a faulty calculator.

this faulty calculator does following:-
1.  Its takes two numbers as input from the user.
2.  it performs wrong operations as follows:-
+ ----> -
* ----> +
- ----> /
/ ----> **
It performs wrong operation 10% of the times.
*/ 

let random = Math.random()
console.log(random)
let a = prompt("Enter first number")
let b = prompt("Enter second number")
let c = prompt("Enter third number")

let obj = {
"+" : "-",
"*" : "+",
"-" : "/",
"/" : "**",
}

if (random>0.1){
    //perform correct calculation
    console.log(`The result is ${a} ${c} ${b}`)
    alert(`The result is ${eval(`${a} ${c} ${b}`)}`)
}else{
    //perform wrong calculation
    c = obj[c]
    alert(`The result is ${eval(`${a} ${c} ${b}`)}`)
}