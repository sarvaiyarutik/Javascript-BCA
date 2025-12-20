
const fruits= ["banana","apple","mango"]

console.log(typeof(fruits))

console.log(fruits)

let num = new Array(10,40,30,40)

console.log(num)


// accessing elements of an array

console.log(fruits[0])

// length no mining count karvu 
console.log(fruits.length)



//  pasal thi count karvu 
console.log(num[num.length -3])



// modifying
  
// start remove and  to new add 

 fruits[0] = "cherry"
   
 console.log(fruits)

//  last add to value

 fruits.push("orange")

 console.log(fruits)

//  fast to add value

 fruits.unshift("sapota")

 console.log(fruits)

//  last value remove

fruits.pop()

console.log(fruits)

// fast value remove 

fruits.shift()

console.log(fruits)

// add and remove 

fruits.splice(1,0,"sapota",'watermelon')

console.log(fruits)


fruits.splice(1,2)

console.log(fruits)

    

for(let i=0;i<=fruits.length;i++){
    console.log(fruits[i])
}


for (let item of fruits){
    console.log(item)
}


// 2 length for a one length 

const vegetables =  ["tomato","potato","ladiesfinger"]

const shoping = fruits.concat(vegetables)

console.log(shoping)


console.log(shoping.join("-"))



let number= [
    [30,74,34,87],
    [23,74,54,95,[90,91[100]]]

]

console.log(number.flat(1))
console.log(number.flat(2))

console.log(number.flat(Infinity))