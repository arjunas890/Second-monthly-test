async function sumAsync(a,b){
    return a + b
}
async function main(){
    const sum = await sumAsync(10,20);
    console.log(sum);
}
main();