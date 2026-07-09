
// quz 01
let mark = 95;

if (mark >= 90) {
    console.log("Grade A++")
}

else if (mark >= 80) {
    console.log("Grade A")
}
else if (mark >= 70) {
    console.log("Grade B")
}
else if (mark >= 60) {
    console.log("Grade C")
} 
else if (mark >= 50) {
    console.log("Grade D")
}
else {
    console.log("Fail")
}


// quzz 02
let age = 15;
let salary = 50000;
let experience = 5;
let cibilScore = 750;

if (age >= 20 && age <= 60) {
    if (salary >= 50000) {
        if (experience >= 2) {
            if (cibilScore >= 700) {
                console.log("loan approved")
            }
            else {
                console.log("not enough score")
            }
        }
        else {
            console.log("experince is not enough")
        }
    }

    else {
        console.log("salry is not enough")
    }
}
else {
    console.log("age is not eligible")
}


// quz 03

let isPrimuemCusomer = false;
let isRegulerCustomer = true;
let amount = 15000;
let coupon = true;
let finalamount;



if (isPrimuemCusomer && amount >= 10000) {   
    finalamount = (amount - (amount * 20 / 100))
}

else if (isPrimuemCusomer && amount10000) {
    finalamount = (amount - (amount * 10 / 100))                                                                                                               
}

else if (isRegulerCustomer && amount >= 10000) {
    finalamount = (amount - (amount * 10 / 100))
}

else {
    finalamount = (amount)
}
if (coupon) {
    finalamount = (finalamount - 500)
}
console.log("final payable amount: " + finalamount)

// quz 04
