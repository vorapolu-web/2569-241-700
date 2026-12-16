// string number boolean

let name1 = "ronaldo";
let age = 40;
let surname = "Siu";
const PI = 3.14;
console.log("Name:", name1);
console.log("Age:", age);
console.log("PI:", PI);
/*
+ คือ บวก
- คือ ลบ
* คือ คูณ
/ คือ หาร
% คือ หารเอาเศษ
*/
let a = 5
let b = 10
let c = a+b

console.log("name1 + surname:", name1 + surname);
console.log(c)

/**
 * == คือ เท่ากับ
 * === คือ เท่ากับและชนิดข้อมูลเหมือนกัน
 * != คือ ไม่เท่ากับ
 * !== คือ ไม่เท่ากับและชนิดข้อมูลไม่เหมือนกัน
 */
let num1 = 10
let num2 = 20
let total = num1 + num2
console.log(total)

//if condition
if (num1 == num2) {
        console.log("num1 เท่ากับ num2")
} 
//if else condition
else if (num1 > num2) {
        console.log("num1 มากกว่า num2")
} else {
        console.log("num1 น้อยกว่า num2")
}
// if else if condition
if (num1 == num2) {
        console.log("num1 เท่ากับ num2")
}else if (num1 > num2) {
        console.log("num1 มากกว่า num2")
}else {
        console.log("num1 น้อยกว่า num2")
}  
let score = 81

if (score >= 80) {
        console.log("Grade:A")
}else if (score >= 70) {
        console.log("Grade:B")
}else if (score >= 60) {
        console.log("Grade:C")
}else if (score > 60) {
    console.log("Grade:D")
}else {
    console.log("Grade:F")
}