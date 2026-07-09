const prompt = require("prompt-sync")();

let totalSeats = 40;

while (totalSeats > 0) {

    console.log("\nAvailable Seats: " + totalSeats);

    let seats = Number(
        prompt("How many seats do you want to book? (0 to Exit): ")
    );

    if (seats === 0) {
        console.log("Booking Cancelled.");
        break;
    }

    if (seats > totalSeats) {
        console.log("❌ Not enough seats available!");
    }

    else {
        totalSeats = totalSeats - seats;

        console.log("✅ " + seats + " seat(s) booked successfully.");
        console.log("Remaining Seats: " + totalSeats);
    }
}

if (totalSeats === 0) {
    console.log("\n🚌 Bus is Full! No seats available.");
}