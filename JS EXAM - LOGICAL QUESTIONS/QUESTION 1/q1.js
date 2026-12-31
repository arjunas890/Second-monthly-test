let numbers = [45,12,78,34,89,23,89,56];
let largest = 0;
let second = 0;

for(let i = 0; i < numbers.length; i++){
    if(numbers[i]>largest ){
        second = largest;
        largest = numbers[i]
    }
    else if(numbers[i]> second && numbers[i] < largest){
        second = numbers[i]
    }
}
console.log(second);
