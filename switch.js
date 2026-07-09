
// // quz 1
// let catogery="food";
// let stoke="5";
// let expiryDate=3;

// switch(catogery){
// case"electronic":


// }








// // quz 2
// let role="student";
// let attendance=88;

// switch(role)
// {
// case"Admin":
// console.log("Hello,")
// break;

// case"Teacher":
// console.log("Hello,")
// break;

// case"student":

// if(attendance>=80){
//     console.log("Eligible for Exam");
// }

// else{
//       console.log("Not Eligible for Exam");
// }
    
// break;

// default:
//     console.log;"invalid member"
// x
// }


// quz 3

let paymentmethod="online";
let amount=10000;
let finalAmount;

switch(paymentmethod){

    case "cash":
if(amount>10000)
    { finalAmount =amount- amount *0.4}
else{
    finalAmount=amount- amount *0.2
}
break;

 case "card":
        if (amount > 10000)
             { finalAmount = amount-amount * 0.7}
            
            else {
            finalAmount = amount-amount * 0.3
        }
        break;

case "online":
    if(amount>12000){
         finalAmount = amount-amount * 0.3}
else{
    finalAmount=amount-amount*0
}
break

}
console.log(finalAmount)