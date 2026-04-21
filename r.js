function greeting(){
    console.log("hello everyone");
}
greeting();
const greet=()=>{
    console.log("hello everyone");
}
greet();

function add(a,b){
    let result=a+b;
    return result;
}
console.log(add(5,6));
const sum=(a,b)=>
{
    let result=a+b;
    return result;
}
console.log(sum(4,5));

const even=()=>{
    for (let i=0;i<10;i+=2){
        console.log(i);
    }
}

