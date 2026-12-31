function findDuplicate(arr){
    let result = [];

    for(let i = 0; i < arr.length; i++){
        if (result.includes(arr[i])){
            return arr[i]
        }
        result.push(arr[i])
    }
    return null;
}
console.log(findDuplicate([1,3,4,2,2]));