let number = [10,52,31,32.14,31,61,31,25,89,41,51,52,45,5,5,7,45,48,]

for(let i = 0; i <=number.length; i++) {
    if(number[i] % 2 !== 0){
        continue;
    }

    console.log(number[i])
}