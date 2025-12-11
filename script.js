// Q :-1 find the maximum number in three numbers ==============

// function maxNumber (a,b,c){
// let max;
// if(a>b &&a>c){
//     max=a
//     console.log(a)
// }else if(b>c){
//     max=b
//     console.log(b)
// }else {
//     max=c
//     console.log(c)
// }
// }

// maxNumber(7,8,6)

// Q:-2 Check if a Number is positive,Negative,or Zero =====================

// function check (num){
// if(num>0){
//     console.log(num,"Is Posotive number")
// }else if(num<0){
// console.log(num,"Is a Negative number")
// }else{
//     console.log(num,"This is Zero")
// }
// }

// check(0)


// Q:-3 Calculate the Electricity bill==================

// function Electricity (bill){
// if(bill<=100){
//     let rate = bill*5
//     console.log(` Your Electricity bill is ${rate}rs`)
// }else if(bill<=200){
//     rate = bill*7
//     console.log(` Your Electricity bill is ${rate}rs`)
// }else if(bill<=300){
//     rate = bill*10
//     console.log(` Your Electricity bill is ${rate}rs`)
// }else{
//     rate = bill*12
//     console.log(`Your Electricity bill is ${rate}rs`)
// }
// }

// Electricity(parseInt(prompt("Enter you Electricty unit")))


// Q:-cheack if character is a vowel or Constant ==============


// function vowelConstant (char='0'){
// if('aeiou'.includes(char.toLowerCase()) && char !==''){
//     return 'vowel'
// }
// else if(/[a-z]/.test(char.toLowerCase())){           [ PENDING QUESTION ] =====
//     return "constant"
// };
// return "Not a valide alphabate"
// }
// vowelConstant(5)


// Q:- cheack if a year is the Leap year

// function LeapYears(years){
// if(years % 400 ==0 ){
//      console.log(`${years}, is a Leap year`)
// }else if(years % 100 == 0){
//     console.log(`${years},this is normal years`)
// }else if(years % 4==0 ){
//     console.log(`${years},this is Leap years`)
// }else{
//     console.log(years,"this is normal year")
// }
// }

// LeapYears(prompt("Enter the year !"))

//  [ HOMEWORK QUESTIONS ] ============

// Q:-1  Cheak trangal type using Sides and Angels 

// function tragel() {
//     let a = parseInt(prompt("Enter the angel !"));
//     let b = parseInt(prompt("Enter the angel !"));
//     let c = parseInt(prompt("Enter the angel !"));

//     if (a * a + b * b === c * c ||
//         a * a + c * c === b * b ||
//         b * b + c * c === a * a) {

//         alert("Right-Angled Triangle");
//     }
//     else if (a === b && b === c) {
//         alert("T Equilateral trangel !");
//     } else if (a === b || a === c || b === c) {
//         alert("Isosceles trangel !")
//     } else {
//         alert("Scalene Triangle");
//     }
// }

// tragel()

// Q:-2 Calculat income tax Based on Slabs

// function incometax(){
//     let income = parseInt(prompt("Enter your Income "));
//     if(income <= 25000){
//         console.log("You have no pay any tax !")
//     }else if(income <= 50000){
//         let five = income*5/100;
//         console.log(`your income tax is ${five}rs`)
//     }else if(income <= 100000){
//         let twenty = income*20/100;
//         console.log(`your income tax is ${twenty}rs`)
//     }else if(income >100000){
//         let thirty = income*30/100;
//         console.log(`your income tax is ${thirty}rs`)
//     }else{
//         console.log("Please Enter the Valid input !")
//     }

// }

// incometax()


// Q:-3 Cheak if a character is a Uppercase,Lowercase,Digit ,or special Character

// let ch = prompt("Enter any character:");
// let code = ch.charCodeAt(0);

// if (code >= 65 && code <= 90) {
//     alert("Uppercase Letter");
// } 
// else if (code >= 97 && code <= 122) {
//     alert("Lowercase Letter");
// }
// else if (code >= 48 && code <= 57) {
//     alert("Digit");
// }
// else {
//     alert("Special Character");
// }
