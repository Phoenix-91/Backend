class Order {
  constructor(id, userId, products, total, status) {
    this.id = id;
    this.userId = userId;
    this.products = products; // array of {productId, quantity}
    this.total = total;
    this.status = status; // e.g., 'pending', 'shipped', 'delivered'
  }
}

module.exports = Order;