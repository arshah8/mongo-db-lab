import { getDB } from '../config/database.js';

export const menuCollection = () => getDB().collection('menu');
export const ordersCollection = () => getDB().collection('orders');

export class RestaurantService {
  static async createMenuItem(item) {
    return await menuCollection().insertOne(item);
  }

  static async getMenuItems(filter = {}) {
    return await menuCollection().find(filter).toArray();
  }

  static async updateMenuItem(filter, update) {
    return await menuCollection().updateOne(filter, { $set: update });
  }

  static async deleteMenuItem(filter) {
    return await menuCollection().deleteOne(filter);
  }

  static async createOrder(order) {
    return await ordersCollection().insertOne(order);
  }

  static async getOrders(filter = {}) {
    return await ordersCollection().find(filter).toArray();
  }

  static async updateOrder(filter, update) {
    return await ordersCollection().updateOne(filter, { $set: update });
  }

  static async deleteOrder(filter) {
    return await ordersCollection().deleteOne(filter);
  }

  static async getMenuItemsByPrepTime(minPrepTime) {
    return await menuCollection().find({ prepTime: { $gt: minPrepTime } }).toArray();
  }

  static async getAverageOrderPrice() {
    const result = await ordersCollection().aggregate([
      {
        $group: {
          _id: null,
          averagePrice: { $avg: '$totalPrice' }
        }
      }
    ]).toArray();
    return result[0]?.averagePrice || 0;
  }
}

