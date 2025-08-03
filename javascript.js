// 1. Data types
// 2. Variable Declarations
// 3. Operators -> Arithmetic,Logical,Conditional,Assignment and Bitwise Operator
// 4. Looping Statement -> if,if-else,if-elseif and switch
// 5. Conditional Statement -> for,forin,while and do-while
// 6. Function, String and Array Methods
// 7. DOM -> Document Object Modeling
// 8. Project -> CRUD

// 1. Data types -> integer,string,boolean,double or float and bigInt

// console.log(10);
// console.log('wajid');
// console.log('wajid1222@gmail.com');
// console.log(10.25);
// console.log(BigInt(1564654654));
// console.log(1>5);

// Variable Declaration -> var,let and const.

// var anyname = datatype;
// var myname = 'wajid';
// var myname = 'ela';
// var myname = 'murale'
// console.log(myname);

// let anyname = datatype;
// let myname = 'wajid';
// let myname = 'ela'
// console.log(myname);

// const anyname = datatype;
// const myage = 'wajid';
// const myage = 50;
// console.log(myage);

// console.log(myname);
// const myname = 'wajid';

// var ela = prompt('enter your name');
// console.log(ela);
// var myage = Number(prompt('enter your age'));
// console.log(BigInt(myage));


// 3. Operators -> Arithmetic,Logical,Conditional,Assignment and Bitwise Operator

// Arithmetic Operator -> +,-,*,/,%

// let firstdata = Number(prompt("Enter your first data"));
// let seconddata = Number(prompt("Enter your second data"));
// console.log(firstdata+seconddata);
// console.log(firstdata-seconddata);
// console.log(firstdata*seconddata);
// console.log(firstdata/seconddata);
// console.log(firstdata%seconddata);

// Logical Operator -> >,<,>=,<=,==,===, !==

// console.log(firstdata>seconddata);
// console.log(firstdata<seconddata);
// console.log(firstdata>=seconddata);
// console.log(firstdata<=seconddata);
// console.log(firstdata==seconddata);
// console.log(firstdata===seconddata);
// console.log(firstdata!==seconddata);

// Conditional operator -> &&, ||,!

// console.log((6>5)&&(5>=5)&&(6==5)&&(6<10));
// console.log((6>5)||(6==5));
// console.log((6>5)&& !(5==5));

// Bitwise operator -> &,|,!
// console.log((5==5)&(1>2));
// console.log((5==5)|(1>2));
// console.log((5==5)& !(1>2));

// Assignment operator -> =
// let myname = 'wajid';
// console.log(myname);

// 4. Looping Statement -> if,if-else,if-elseif and switch

// Syntax -> procedure -> 

// if (condition) {
    // True statement
// }

// if ((6 == 5)||(6==5)) {
//     console.log('correct logic');   
// }

// if-else syntax
// if (condition) {
    
// } else {
    
// }

// if (6==5) {
//     console.log('correct logic');
    
// } else {
//     console.log('wrong logic');
    
// }

// let myage = Number(prompt("enter your age"));

// if (myage > 18) {
//     console.log('eligible for vote');
    
// }


// let myage = Number(prompt('enter your age'));

// if (myage > 18) {
//     console.log('eligible for vote');   
// }
// else{
//     console.log('not eligible for vote');
// }

// let mysalary = Number(prompt("enter your salary:"));

// if (mysalary >10000 && mysalary <=20000) {
//     console.log('eligible for 1 lakhs');
    
// } 
// else if (mysalary >20000 && mysalary <=30000) {
//     console.log('eligible for 2 lakhs');
    
// }
// else if (mysalary >30000 && mysalary <60000) {
//     console.log('eligible for any lakhs');
    
// }
// else {
//     console.log('not eligible');
    
// }
//  let myage = Number(prompt('enter your age'));

// switch (true) {
//     case myage >= 18:
//          console.log('eligible for vote');  
//         break;

//     default:
//         console.log('not eligible for vote');
//         break;
// }
// let mysalary = Number(prompt("enter your salary:"));
// switch (true) {
//     case mysalary >10000 && mysalary <=20000:
//         console.log('eligible for 1 lakhs');
//         break;
//     case mysalary >20000 && mysalary <=30000:
//         console.log('eligible for 2 lakhs');
//         break;
//     case mysalary >30000 && mysalary <60000:
//         console.log('eligible for any lakhs');
//         break;
//     default:
//         console.log('not eligible');
//         break;
// }


// 5. Conditional Statement -> for,forin,while and do-while
// 6. Function, String and Array Methods

// let firstnumber = Number(prompt("Enter your first number:"))
// let secondnumber = Number(prompt("Enter your second number"))


// for (let index = firstnumber; index < secondnumber; index++) {
//     console.log(index);  
// }


// let firstnumber = Number(prompt("Enter your first number:"));
// let secondnumber = Number(prompt("Enter your second number"));
// while (firstnumber <secondnumber) {
//     console.log(firstnumber);
//     firstnumber++;
// }


// let index = 0;
// do{
//     console.log(index);
//     index++;    
// }while (index < 5) 

// Function


// function eventprogram() {
//     if (1==1) {
//         console.log('true');   
//     }
//     console.log('event');
// }

// function agecalculation() {
//     let myage = Number(prompt("Enter your age"));
//     if (myage > 18) {
//         console.log('eligible');        
//     } else {
//         console.log('not eligible');        
//     }
// }


// function agecalculation(params,numbers,twentty) {
//     console.log(params);
    
//     if (numbers == 10) {
//         console.log('true');
//     }
// }

// function agecalculation(params) {
//     let myage = Number(prompt("Enter your age"));
//     if (myage > 18) {
//         console.log('eligible');        
//     } else {
//         console.log('not eligible');        
//     }
//     return myage

// }
// const valuefromname = agecalculation()
// console.log(valuefromname);

// let myname = '     wajid   ';
// console.log(myname);

// console.log(myname.toLocaleUpperCase());
// console.log(myname.toLocaleLowerCase());
// console.log(myname.toLocaleUpperCase());
// console.log(myname.charAt(4));
// console.log(myname.length);
// console.log(myname.indexOf('a'));
// console.log(myname.trim());
// console.log(myname.trimStart());
// console.log(myname.trimEnd());

// let myname = ['wajid',10,10.25,true,false];
// console.log(myname);

// let myname = [];
// myname[0]= 'wajid';
// myname[1] = true
// console.log(myname);

// let myname = ['wajid',[10],[10.25],true,false];
// const another = [1,2,3,4]
// console.log(myname);
// console.log(myname.push('ela'));
// console.log(myname.unshift('ela'));
// console.log(myname.pop());
// console.log(myname.shift());
// console.log(myname.splice(2,3,'ela'));
// console.log(myname.flat());
// console.log(myname.concat(another).flat());
// console.log(myname.join('-'));
// console.log(myname);


// For-in
// const mydata = ['wajid',true,10,2.3]
// const mydata = [
//     {
//         myname:'wajid',
//         myage:25
//     },
//     {
//         myname:'ela',
//         myage:30
//     }
// ]
// console.log(mydata);
// mydata.forEach(element => {
//     console.log(element.myname,element.myage);
// });
// const onedata = {
//     myname:'wajid',
//     myage:25,
//     role:'developer'
// }
// console.log(onedata.myname);
// for (const key in onedata) {
//     console.log(key);
//     console.log(onedata[key]);    
// }

// DOM -> Document Object Modeling or manipulation.
// let h1tagcall = document.getElementsByTagName("h1")[1];
// let h1tagcall = document.getElementsByClassName("color2")[0];
// let h1tagcall = document.querySelectorAll("#two")[0];
// let h1tagcall = document.querySelector("#one");
let h1tagcall = document.getElementById("two");
// h1tagcall.innerText +='Javascript class';
h1tagcall.innerText = h1tagcall.innerText + 'Javascript class';
// console.log(h1tagcall);