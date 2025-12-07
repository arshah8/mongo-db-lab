import { connectDB, closeDB } from '../config/database.js';
import { RestaurantService } from '../models/restaurant.js';
import { EventService } from '../models/events.js';

async function initData() {
  try {
    await connectDB();

    console.log('Initializing Restaurant Order System data...');
    
    const menuItems = [
      { itemName: 'Pizza', category: 'Main Course', price: 12.99, isAvailable: true, prepTime: 15 },
      { itemName: 'Burger', category: 'Main Course', price: 8.99, isAvailable: true, prepTime: 10 },
      { itemName: 'Pasta', category: 'Main Course', price: 11.99, isAvailable: true, prepTime: 20 },
      { itemName: 'Ice Cream', category: 'Dessert', price: 4.99, isAvailable: true, prepTime: 5 },
      { itemName: 'Steak', category: 'Main Course', price: 24.99, isAvailable: true, prepTime: 25 }
    ];

    const menuResults = await Promise.all(
      menuItems.map(item => RestaurantService.createMenuItem(item))
    );

    const menuIds = menuResults.map(r => r.insertedId);

    const orders = [
      {
        customerId: 'CUST001',
        itemId: menuIds[0].toString(),
        quantity: 2,
        orderDate: new Date(),
        totalPrice: 25.98
      },
      {
        customerId: 'CUST002',
        itemId: menuIds[1].toString(),
        quantity: 1,
        orderDate: new Date(),
        totalPrice: 8.99
      },
      {
        customerId: 'CUST003',
        itemId: menuIds[2].toString(),
        quantity: 3,
        orderDate: new Date(),
        totalPrice: 35.97
      }
    ];

    await Promise.all(orders.map(order => RestaurantService.createOrder(order)));

    console.log('Restaurant data initialized successfully');

    console.log('Initializing Event Management Platform data...');

    const events = [
      {
        name: 'Rock Concert',
        category: 'Music',
        date: new Date('2025-07-15'),
        venue: 'Concert Hall',
        maxAttendees: 1000
      },
      {
        name: 'Coding Workshop',
        category: 'Education',
        date: new Date('2025-06-15'),
        venue: 'Tech Center',
        maxAttendees: 50
      },
      {
        name: 'Art Exhibition',
        category: 'Arts',
        date: new Date('2025-08-01'),
        venue: 'Gallery',
        maxAttendees: 200
      },
      {
        name: 'Tech Conference',
        category: 'Technology',
        date: new Date('2025-09-10'),
        venue: 'Convention Center',
        maxAttendees: 500
      },
      {
        name: 'Food Festival',
        category: 'Food & Drink',
        date: new Date('2025-07-20'),
        venue: 'Park',
        maxAttendees: 300
      }
    ];

    const eventResults = await Promise.all(
      events.map(event => EventService.createEvent(event))
    );

    const eventIds = eventResults.map(r => r.insertedId);

    const registrations = [
      {
        eventId: eventIds[0].toString(),
        attendeeId: 'ATT001',
        registrationDate: new Date(),
        ticketPrice: 75.00
      },
      {
        eventId: eventIds[1].toString(),
        attendeeId: 'ATT002',
        registrationDate: new Date(),
        ticketPrice: 50.00
      },
      {
        eventId: eventIds[2].toString(),
        attendeeId: 'ATT003',
        registrationDate: new Date(),
        ticketPrice: 25.00
      }
    ];

    await Promise.all(
      registrations.map(reg => EventService.createRegistration(reg))
    );

    console.log('Event data initialized successfully');
    console.log('All data initialization complete!');

  } catch (error) {
    console.error('Error initializing data:', error);
  } finally {
    await closeDB();
  }
}

initData();

