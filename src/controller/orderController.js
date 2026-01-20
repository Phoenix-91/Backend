const Order = require('../model/Order');
const { orders, nextOrderId, products } = require('../data');

const getAllOrders = (req, res) => {
  res.json(orders);
};

const getOrderById = (req, res) => {
  const order = orders.find(o => o.id == req.params.id);
  if (!order) return res.status(404).json({ message: 'Order not found' });
  res.json(order);
};

const createOrder = (req, res) => {
  const { products: orderProducts } = req.body; // orderProducts: [{productId, quantity}]
  const userId = req.user.id; // Get userId from authenticated user
  let total = 0;
  for (let item of orderProducts) {
    const product = products.find(p => p.id == item.productId);
    if (!product) return res.status(400).json({ message: `Product ${item.productId} not found` });
    total += product.price * item.quantity;
  }
  const order = new Order(nextOrderId++, userId, orderProducts, total, 'pending');
  orders.push(order);
  res.status(201).json(order);
};

const updateOrder = (req, res) => {
  const order = orders.find(o => o.id == req.params.id);
  if (!order) return res.status(404).json({ message: 'Order not found' });
  const { status } = req.body;
  order.status = status || order.status;
  res.json(order);
};

const deleteOrder = (req, res) => {
  const index = orders.findIndex(o => o.id == req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Order not found' });
  orders.splice(index, 1);
  res.status(204).send();
};

module.exports = {
  getAllOrders,
  getOrderById,
  createOrder,
  updateOrder,
  deleteOrder
};