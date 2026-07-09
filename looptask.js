// // let Password = "";
// // let attempts =0;

// // while(attempts<3)
// //     {

// // Password=prompt("enter password");
// // if(Password==="1234"){
// //     console.log("login sucessfull");
// //     break;
// // }


// //     else{
// //         attempts++
// //     console.log("wrong password try again");
    

// //     }
// // }

//  const prompt = require("prompt-sync")();

// let balance = 50000;

// while(balance > 0){

//     let withdraw = Number(
//         prompt("Enter Withdrawal Amount (0 to Exit): ")
//     );

//     if(withdraw === 0){

//         console.log("Thank You");
//         break;

//     }

//     if(withdraw > balance){

//         console.log("sorry Insufficient Balance");

//     }

//     else{

//         balance = balance - withdraw;

//         console.log(
//             "Remaining Balance: " + balance
//         );

//     }

// }


const prompt = require("prompt-sync")();

let totalSeats = 40;
let bookedSeats = 0;

while (bookedSeats < totalSeats) {
    let book = prompt("Do you want to book a seat? (yes/no): ");

    if (book === "no") {
        console.log("Booking stopped.");
        break;
    }

    if (book === "yes") {
        bookedSeats++;
        console.log("Seat booked successfully ✅");
        console.log("Booked Seats: " + bookedSeats);
        console.log("Available Seats: " + (totalSeats - bookedSeats));
    } 
    else {
        console.log("Please enter yes or no only.");
    }
}

if (bookedSeats === totalSeats) {
    console.log("Bus is full ❌ No more seats available.");
}