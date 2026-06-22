const shopperName = prompt("Enter your name for the shopping bill:") || "Guest";
const item1Name = prompt("Item 1 name:") || "Item 1";
const item1Price = +prompt("Item 1 price:") || 0;
const item1Qty = +prompt("Item 1 quantity:") || 0;
const item2Name = prompt("Item 2 name:") || "Item 2";
const item2Price = +prompt("Item 2 price:") || 0;
const item2Qty = +prompt("Item 2 quantity:") || 0;
const item3Name = prompt("Item 3 name:") || "Item 3";
const item3Price = +prompt("Item 3 price:") || 0;
const item3Qty = +prompt("Item 3 quantity:") || 0;

const items = [
  { name: item1Name, price: item1Price, qty: item1Qty, total: item1Price * item1Qty },
  { name: item2Name, price: item2Price, qty: item2Qty, total: item2Price * item2Qty },
  { name: item3Name, price: item3Price, qty: item3Qty, total: item3Price * item3Qty }
];

const subtotal = items[0].total + items[1].total + items[2].total;
const taxRate = 0.08;
const taxAmount = subtotal * taxRate;
const discount = subtotal >= 100 ? subtotal * 0.1 : 0;  
const totalAmount = subtotal + taxAmount - discount;

const bill = {
  shopper: shopperName,
  itemCount: (item1Name ? 1 : 0) + (item2Name ? 1 : 0) + (item3Name ? 1 : 0),
  subtotal: subtotal,
  tax: taxAmount,
  discount: discount,
  total: totalAmount,
  items: items
};

const detailLine1 = `1. ${items[0].name}: $${items[0].price.toFixed(2)} × ${items[0].qty} = $${items[0].total.toFixed(2)}`;
const detailLine2 = `2. ${items[1].name}: $${items[1].price.toFixed(2)} × ${items[1].qty} = $${items[1].total.toFixed(2)}`;
const detailLine3 = `3. ${items[2].name}: $${items[2].price.toFixed(2)} × ${items[2].qty} = $${items[2].total.toFixed(2)}`;

const billSummary = `Shopping Bill for ${bill.shopper}\n\n${detailLine1}\n${detailLine2}\n${detailLine3}\n\nSubtotal: $${bill.subtotal.toFixed(2)}\nTax (8%): $${bill.tax.toFixed(2)}\nDiscount: $${bill.discount.toFixed(2)}\nTotal: $${bill.total.toFixed(2)}`;

console.log("--- Shopping Bill Generator ---");
console.log(billSummary);

confirm("Show bill summary?") ? alert(billSummary) : console.log("Bill display canceled by user.");
