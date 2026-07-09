
let studentName = "Ahshan";
let age = 22;
let course = "Full Stack Development";
let courseFee = 50000;
let booksFee = 5000;
let hostelFee = 10000;
let discount = 5000;
let paidAmount = 30000;
let marks = 78;
let isPaid = false;
let hasScholarship = true;
let attendance = 85;
let bonusMarks = 5;
let loginCount = 0;
let teacher = null;
let project = { title: "POS System", frontend: { framework: "React" } };

let totalfee=courseFee+booksFee+hostelFee;
console.log("total fee:" +" "+totalfee)

let feeAfterDiscount=totalfee-discount
console.log("AfterDiscount:" + ""+feeAfterDiscount)

let remainingBalance=feeAfterDiscount-paidAmount
console.log("RemainingBalance:" + ""+ remainingBalance)

let installment=remainingBalance/6
console.log("Installment: "+installment )

let modulesFee=remainingBalance%installment
console.log("modulesFee: "+ modulesFee)

let squareOfBounus= bonusMarks** 2
console.log("BounusMarks: " + squareOfBounus)


let x=80;
x+=8
console.log(x) 

age=22;
console.log(age==18);

marks=78;
console.log(marks===78);

attendance=85;
console.log(attendance!=78);

discount=5000;
console.log(discount<6000)






