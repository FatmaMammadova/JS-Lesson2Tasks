"use strict";

// Task 1
//  Verilmis a, b, c ededlerinden en boyuk olani tapin.

// function findMaxValue(a, b, c){
//     if(a>b && a>c){
//         return a;
//     }
//     else if(b>a && b>c){
//         return b;
//     }
//     else if(c>b && c>a){
//         return c;
//     }
// }

// let result = findMaxValue(5,6,7);
// console.log(result);

// Task 2
//

// function averageValue(a,b,c){
//     let avg = (a+b+c)/3;
//     return avg;
// }

// let result1 = averageValue(5,6,7);
// console.log(result1);

// Task3


// function sum(num){
//     let arr = num.toString().split('').map(Number)
//     let sum = 0
//     arr.forEach(element => 
//         sum += element
//     );
//     return sum;
// };

// function sum(num){
//     let sum = 0
//     let len = num.toString().lenght;
//     for(let i=0; i<len; i++){
//         for(let j=len-1; j > 1; j--){
//             sum += (num / (10**j) | 0 ;
//         }
//     }
//     return sum;
// };

// let result2 = sum(21);
// console.log(result2);

function sum(num) {
    let sum = 0;
    let len = num.toString().length;
    for (let i = 0; i < len; i++) {
        for (let j = len - 1; j >= 0; j--) {
            let shifted = (num / (10 ** j)) | 0;
            sum += (shifted % 10);
        }
    }
    return sum;
}

let result2 = sum(21);
console.log(result2); 

// Task4

// function checkCondition(num){
//     if (num % 3 == 0 && num % 7 == 0){
//         return true;
//     }
//     return false;
// }

// let result3 = checkCondition(21);
// console.log(result3);
