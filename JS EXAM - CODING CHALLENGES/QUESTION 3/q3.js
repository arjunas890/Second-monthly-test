function findCommon(a,b){
    let result = [];

    for(let i = 0; i < a.length; i++){
        if(b.includes(a[i])&& !result.includes(a[i])){
            result.push(a[i])

        }
    }
    return result;
}
const a = [1,2,3,4,5]
const b = [3,4,5,6,7]

console.log(findCommon(a,b));


