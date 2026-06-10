import Order from '../models/Order.js';

export const createOrder = async (req, res) => {
  const { products, totalPrice } = req.body;
  if (!products || !products.length) {
    return res.status(400).json({ message: 'No products provided' });
  }
  const order = await Order.create({
    user: req.user._id,
    products,
    totalPrice
  });
  res.status(201).json(order);
};

export const getOrders = async (req, res) => {
  const orders = await Order.find().populate('user', 'name email');
  res.json(orders);
};

export const getMyOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).populate('products.product', 'name price');
  res.json(orders);
};

export const getOrderById = async (req, res) => {
  const order = await Order.findById(req.params.id).populate('user', 'name email');
  if (!order) {
    return res.status(404).json({ message: 'Order not found' });
  }
  res.json(order);
};
