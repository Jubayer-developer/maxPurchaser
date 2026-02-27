const orders = [
  { user: "A", amount: 500, status: "paid" },
  { user: "B", amount: 300, status: "pending" },
  { user: "A", amount: 200, status: "paid" },
  { user: "C", amount: 700, status: "paid" },
];

let userTotal = {};

// Step-1: Group paid orders by user
for (let i = 0; i < orders.length; i++) {
  let currentOrder = orders[i];

  if (currentOrder.status === "paid") {
    if (userTotal[currentOrder.user]) {
      userTotal[currentOrder.user] += currentOrder.amount;
    } else {
      userTotal[currentOrder.user] = currentOrder.amount;
    }
  }
}

// Step-2: Find max spender
let maxAmount = 0;
let maxUser = null;

for (let user in userTotal) {
  if (userTotal[user] > maxAmount) {
    maxAmount = userTotal[user];
    maxUser = user;
  }
}

console.log("User Totals:", userTotal);
console.log("Top Spender:", maxUser);
console.log("Amount:", maxAmount);
