let text = "swiss"
for(let i = 0;
     i < text.length; 
     i++
){
if(text.indexOf(text[i])
    ===
text.lastIndexOf(text[i])){

    console.log(text[i]);
    break;

}
}