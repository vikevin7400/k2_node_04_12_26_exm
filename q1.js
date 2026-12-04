let a = 10
let b = 20
let c = a+b;

console.log(c);


function add(x,y) {
    console.log(x+y)
}

function sub(x,y) {
    console.log(x-y)
}

function mul(x,y) {
    console.log(x*y)
}

function div(x,y) {
    console.log(x/y)
}
class Calculator {
    
    square(x) {
        return x*x
    }
}

const obj = new Calculator();

console.log(obj.square(5));


module.exports = {c,add,sub,mul,div,Calculator}
