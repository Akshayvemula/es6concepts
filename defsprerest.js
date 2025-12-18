// default parameters 
// if in case you dont want to give arguements to the function parameters , you can also add default parameters
// and if you give arguements anyways even if you give default parameter , the arguemets can over write 


function multiply(num1=2,num2=3) {
    return num1 * num2 ;
}
console.log(multiply())



// spread operator 


const array1 = [1,2,3,4];
const array2 = [5,6,7,8];


console.log(...array1); // prints entire array
console.log([...array1,...array2]) // merges array1+ array2



// rest parameters 


function add(a,...c) {
  console.log(a,c)
  return "akshay"
}

console.log(add(2,3,2,3,4,5,6,7));


