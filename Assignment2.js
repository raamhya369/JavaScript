//Smart Billing system
let customerName = "John Doe";
let customerType = "Premium";
let purchaseAmount = 7456;
///////////////
//1. Calculate Discount 



//calculate discount
if (customerType === "Premium") {
    
    if (purchaseAmout >= 5000) {
     discount = purchaseAmout * 0.20;
 } else {
     discount = purchaseAmout * 0.10;
    }
    
} else if (customerType === "regular") {

    if (purchaseAmout <= 5000) {
        discount = purchaseAmout * 0.10;
    } else {
        discount = purchaseAmout * 0.05;
    }   
    
}

//Calculate GST
let discountedAmount = purchaseAmout - discount;
let gst = discountedAmount * 0.18;

//Calculate Final Bill
let finalBill =  discountedAmount + gst;
//4. Payment Method Message- use switch case*/

//Display Menu
console.log("Choose an action:");
console.log("1. Calculate Discount");
console.log("2. Add GST");
console.log("3. Final Bill Amount");
console.log("4. Payment Method");

//customer's Main Menu Choice
let menuChoice = 3;

// Handle Menu Choice
switch(menuChoice) {
    case 1:
    console.log("Customer:", customerName);
    console.log("Discount Amount:", discount);
    break;
    case 2:
    console.log("Customer:", customerName);
    console.log("GST Amount:", gst);
    console.log("Total Amount With GST:", purchaseAmout + gst);
    break;
    case 3:
    console.log("Customer:", customerName);
    console.log("Purchase Amount:", purchaseAmout);
    console.log("Discount Amount:", discount);
    console.log("GST Amount:", gst);
    console.log("Final Bill Amount:", finalBill);
    
     //Payment Method Choice
         let paymentChoice = 2;

         switch (paymentChoice) {
            case 1:
                console.log("Payment Method: Cash");
                break;
            case 2:
                console.log("Payment Method: UPI");
                break;
            case 3:
                console.log("Payment Method: card");
                break;
            default:
                console.log("Invalid payment method choice.");
         }
        break;
    default:
        console.log("Invalid menu choice.");

        }

