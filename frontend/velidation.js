let Email=prompt("Ener your email");
if(Email[2]=="@"){
    console.log("invalid email");
}
else{
    console.log(" valid email")
}
for(let i=0;i<Email.length;i++){
    console.log(i);
}
let i=0;
console.log("==================")
do{
    console.log(Email[i])
    i++;
}
while(i<Email.length){
i++;
}
let student={
    name:"goutam",
    age:23,
    email:"goutam@gmail.com"
};
for(let i in student){
    console.log(student[i]);
}
let str="Elephent";
for(let i of str){
    console.log(i);
}
let student1=[1,12,22,43,54];
student1.forEach(Element=>{
    console.log(Element);
})







