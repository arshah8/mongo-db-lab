import express from 'express';
import { RestaurantService } from '../models/restaurant.js';

const router = express.Router();

router.post('/menu', async (req, res) => {
  try {
    const result = await RestaurantService.createMenuItem(req.body);
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/menu', async (req, res) => {
  try {
    const { category, maxPrice } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (maxPrice) filter.price = { $lt: parseFloat(maxPrice) };
    const items = await RestaurantService.getMenuItems(filter);
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/menu/:itemName', async (req, res) => {
  try {
    const result = await RestaurantService.updateMenuItem(
      { itemName: req.params.itemName },
      req.body
    );
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/menu/:itemName', async (req, res) => {
  try {
    const result = await RestaurantService.deleteMenuItem({ itemName: req.params.itemName });
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/orders', async (req, res) => {
  try {
    const result = await RestaurantService.createOrder(req.body);
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/orders', async (req, res) => {
  try {
    const orders = await RestaurantService.getOrders(req.query);
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/orders', async (req, res) => {
  try {
    const result = await RestaurantService.deleteOrder({ customerId: req.query.customerId });
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/menu/prep-time/:minutes', async (req, res) => {
  try {
    const items = await RestaurantService.getMenuItemsByPrepTime(parseInt(req.params.minutes));
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/orders/average-price', async (req, res) => {
  try {
    const average = await RestaurantService.getAverageOrderPrice();
    res.json({ averagePrice: average });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;

