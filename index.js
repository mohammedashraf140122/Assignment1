// 1---Convert the string "123" to a number and add 7. (0.5 Grade)

/*
let string = "123";
let num = Number(string);
console.log(num + 7);
*/


// 2-- Check if the given variable is falsy and return "Invalid" if it is. (0.5 Grade)

/*
let given = 0;
let check = Boolean(given);
if (check === false) {
    console.log("Invalid");
}
else {
    console.log("Valid");
}
*/


// 3-- Use for loop to print all numbers between 1 and 10, skipping even numbers using continue (0.5 Grade)

/*
let arr1 = [1,2,3,4,5,6,7,8,9,10];
for( let i=0 ; i < arr1.length; i++){
    if (arr1[i] % 2 === 0) {
        continue;
    }
    console.log(arr1[i]); 
}
*/




// 4--  Create an array of numbers and return only the even numbers using filter method. 

/*
let num=[1,2,3,4,5,6,7,8,9,10];
let even = num.filter(num => num % 2 === 0);
console.log(even);
*/


// 5--  Use the spread operator to merge two arrays, then return the merged array

/*
arr1 = [1, 2, 3]; 
arr2 = [4, 5, 6];
let merge = [...arr1, ...arr2];
console.log(merge);
*/


// 6-- Use a switch statement to return the day of the week given a number (1 = Sunday ...., 7 = Saturday)
/*
function getDay(daynumber) {

switch(daynumber) {
    case 1:
        return "sunday";

    case 2:
        return "monday";

    case 3:
        return "tuesday"; 
    case 4:
        return "wednesday"; 
    case 5:
        return "thursday";
    case 6:
        return "friday";
    case 7:
        return "saturday";
    default:
        return "invalid input"; }                  

}

console.log(getDay(2));
*/

// 7-- Create an array of strings and return their lengths using map

/*
const getLengths = arr => arr.map(str => str.length);

console.log(getLengths(["a", "ab", "abc"])); 
*/

// 8-- Function checks if a number is divisible by 3 and 5
/*
function checkDivisible(num) {
    if (num % 3 === 0 && num % 5 === 0) {
        return "Divisible by both";
    } else {
        return "Not divisible by both";
    }
}

console.log(checkDivisible(15));
*/



// 9-- Arrow function returns square of a number
/*
const square = num => num * num;

console.log(square(5)); 
*/



// 10-- Function destructures object and returns formatted string
/*
function formatPerson({ name, age }) {
    return `${name} is ${age} years old`;
}

console.log(formatPerson({name:'John', age:25}));
*/


// 11. Function accepts multiple params and returns their sum
/*
function sumNumbers(...nums) {
    return nums.reduce((total, n) => total + n, 0);
}

console.log(sumNumbers(1, 2, 3, 4, 5));
*/


// 12-- Function returns a promise resolved after 3 seconds
/*
function delayedSuccess() {
    return new Promise(resolve => {
        setTimeout(() => resolve("Success"), 3000);
    });
}
delayedSuccess().then(console.log);
*/




//13. Function to find largest number in array
/*
function findLargest(arr) {
    return Math.max(...arr);
}

console.log(findLargest([1, 3, 7, 2, 4]));
*/




//14-- Function returns array of object keys
/*
function getKeys(obj) {
    return Object.keys(obj);
}

console.log(getKeys({name:"John", age:30}));
*/



// 15-- Function splits string into array of words
/*
function splitWords(str) {
    return str.split(" ");
}
console.log(splitWords("The quick brown fox"));

*/



/*
1-- الفرق بين forEach و for...of:
- forEach تُستخدم على Arrays فقط ولا تسمح باستخدام break أو continue وهي مناسبة عند تنفيذ عملية على كل عنصر بدون إيقاف اللوب.
- for...of تعمل على جميع الـ iterables مثل Array و String و Map و Set وتسمح باستخدام break و continue وتُستخدم عند الحاجة للتحكم في إيقاف اللوب.

2-- Hoisting و Temporal Dead Zone (TDZ):
- Hoisting هو رفع التصريحات للأعلى قبل التنفيذ، مثال: console.log(x); var x = 5; تُرجع undefined لأن var يتم رفعها بدون القيمة.
- TDZ هي منطقة لا يسمح فيها باستخدام المتغير قبل الإعلان عنه مثل let و const، مثال: console.log(a); let a = 10; ينتج Error بسبب TDZ.

3-- الفرق بين == و ===:
- == يقارن القيم بعد type coercion مثل 5 == "5" يعيد true.
- === يقارن القيمة ونوع البيانات بدون تحويل مثل 5 === "5" يعيد false، والأفضل دائمًا استخدام ===.

4-- كيفية عمل try-catch وأهميته في async:
- try يحتوي الكود المتوقع حدوث خطأ فيه، و catch يعمل عند حدوث الخطأ.
- في async مهم لأنه يتعامل مع أخطاء Promises و async/await لمنع توقف البرنامج، مثال: try { await Promise.reject("Fail"); } catch(e) { console.log(e); }

5-- الفرق بين Type Conversion و Type Coercion:
- Type Conversion تحويل صريح مثل Number("5") و String(100).
- Type Coercion تحويل تلقائي من JavaScript مثل 5 + "5" → "55" و "10" - 2 → 8.
*/





