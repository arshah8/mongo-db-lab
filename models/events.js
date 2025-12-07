import { getDB } from '../config/database.js';

export const eventsCollection = () => getDB().collection('events');
export const registrationsCollection = () => getDB().collection('registrations');

export class EventService {
  static async createEvent(event) {
    return await eventsCollection().insertOne(event);
  }

  static async getEvents(filter = {}) {
    return await eventsCollection().find(filter).toArray();
  }

  static async updateEvent(filter, update) {
    return await eventsCollection().updateOne(filter, { $set: update });
  }

  static async deleteEvent(filter) {
    return await eventsCollection().deleteOne(filter);
  }

  static async createRegistration(registration) {
    return await registrationsCollection().insertOne(registration);
  }

  static async getRegistrations(filter = {}) {
    return await registrationsCollection().find(filter).toArray();
  }

  static async updateRegistration(filter, update) {
    return await registrationsCollection().updateOne(filter, { $set: update });
  }

  static async deleteRegistration(filter) {
    return await registrationsCollection().deleteOne(filter);
  }

  static async getEventsByMaxAttendees(maxAttendees) {
    return await eventsCollection().find({ maxAttendees: { $lt: maxAttendees } }).toArray();
  }

  static async getTotalTicketRevenue(eventId) {
    const result = await registrationsCollection().aggregate([
      {
        $match: { eventId: eventId }
      },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: '$ticketPrice' }
        }
      }
    ]).toArray();
    return result[0]?.totalRevenue || 0;
  }
}

