
// let num = [10,20,30,50,60,70]



// console.log(num.slice(2,5))

// // length reverse 

// console.log(num.reverse())




let num = [100,200,300,400,500,600,700]

// index position 

console.log(num.indexOf(400))

console.log(num[3])


num = [30,70,50,80,40,20,60,]

console.log(num)

// length count 
console.log(num.sort())

console.log(num.sort((a,b)=>b-a))


let alphabet = ["e","r","v","o","s","a","t"]

console.log(alphabet.sort())


const numberArray = [10,20,30,40,50,60,70,80,90];

// find to index array

let numGreaterThanindex = numberArray.find((values)=> values > 50);
console.log("index of numGreaterThan5 in numArray is:",numGreaterThanindex)

let numGreaterThan5index = numberArray.findIndex((values)=> values >50);

console.log("index of numGreaterThan5 in numArray is :" ,numGreaterThan5index)


const fruits = [

    "apple",
    "mango",
    "watermelon",
    "strawberry",
    "cherry",
    "grapes"
] ;
   
// slice

console.log(fruits.slice(2,5))

// splice add and remove element

    console.log("fruits array before",fruits)

                    console.log("fruit array op with splice adding one more fruits in second index op :",fruits.splice(1,2,"cherry"))



console.log("fruits array after", fruits);

let number1 = [4,67,4,7,3,8,9,45,32,7,4,5,7,9]
console.log(
  "num greater than 67 is available ?",
  num.some((values) => values > 67)
);


console.log(
  "checking every elements that num greater than 45 is available :",
  num.every((values) => values > 45)
);

console.log(
  "check number every number  is greater than 1 or not ?",
  num.every((values) => values > 1)
);


 



