let products = [
  { id: 1, name: 'Laptop', description: 'High-performance laptop', price: 999.99, category: 'Electronics', stock: 10 },
  { id: 2, name: 'Book', description: 'Bestselling novel', price: 19.99, category: 'Books', stock: 50 },
  { id: 3, name: 'Shoes', description: 'Comfortable running shoes', price: 79.99, category: 'Footwear', stock: 25 }
];
let users = [
  { id: 1, name: 'John Doe', email: 'john@example.com', password: 'password123' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', password: 'password456' }
];
let orders = [];
let nextProductId = 4;
let nextUserId = 3;
let nextOrderId = 1;

module.exports = {
  products,
  users,
  orders,
  nextProductId,
  nextUserId,
  nextOrderId
};