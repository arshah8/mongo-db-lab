import { connectDB, closeDB } from '../config/database.js';
import { RestaurantService } from '../models/restaurant.js';
import { EventService } from '../models/events.js';
import { ObjectId } from 'mongodb';

async function demo() {
  try {
    await connectDB();

    console.log('\nRestaurant Order System Demo\n');

    console.log('1. Create: Inserting new menu item (Salad)...');
    const salad = await RestaurantService.createMenuItem({
      itemName: 'Salad',
      category: 'Appetizer',
      price: 7.99,
      isAvailable: true,
      prepTime: 8
    });
    console.log('Salad inserted:', salad.insertedId);

    console.log('\n2. Read: Querying menu items by category with price < $15...');
    const affordableItems = await RestaurantService.getMenuItems({
      category: 'Main Course',
      price: { $lt: 15 }
    });
    console.log('Affordable Main Course items:', affordableItems.map(i => i.itemName));

    console.log('\n3. Update: Setting isAvailable = false for Pizza...');
    await RestaurantService.updateMenuItem(
      { itemName: 'Pizza' },
      { isAvailable: false }
    );
    console.log('Pizza availability updated');

    console.log('\n4. Delete: Removing order by customerId...');
    const deleteResult = await RestaurantService.deleteOrder({ customerId: 'CUST001' });
    console.log('Orders deleted:', deleteResult.deletedCount);

    console.log('\n5. Analyze: Menu items with prepTime > 20 minutes...');
    const slowItems = await RestaurantService.getMenuItemsByPrepTime(20);
    console.log('Items with prepTime > 20:', slowItems.map(i => i.itemName));

    console.log('\n6. Analyze: Average order totalPrice...');
    const avgPrice = await RestaurantService.getAverageOrderPrice();
    console.log('Average order price: $' + avgPrice.toFixed(2));

    console.log('\nEvent Management Platform Demo\n');

    console.log('1. Create: Inserting new event (Tech Meetup)...');
    const meetup = await EventService.createEvent({
      name: 'Tech Meetup',
      category: 'Technology',
      date: new Date('2025-07-25'),
      venue: 'Co-working Space',
      maxAttendees: 100
    });
    console.log('Tech Meetup inserted:', meetup.insertedId);

    console.log('\n2. Read: Querying events by category occurring after 2025-06-01...');
    const futureEvents = await EventService.getEvents({
      category: 'Technology',
      date: { $gt: new Date('2025-06-01') }
    });
    console.log('Future Technology events:', futureEvents.map(e => e.name));

    console.log('\n3. Update: Increasing maxAttendees by 10 for Tech Meetup...');
    const event = await EventService.getEvents({ _id: meetup.insertedId });
    if (event.length > 0) {
      await EventService.updateEvent(
        { _id: meetup.insertedId },
        { maxAttendees: event[0].maxAttendees + 10 }
      );
      console.log('Max attendees updated to:', event[0].maxAttendees + 10);
    }

    console.log('\n4. Delete: Removing event by name...');
    const deleteEventResult = await EventService.deleteEvent({ name: 'Food Festival' });
    console.log('Events deleted:', deleteEventResult.deletedCount);

    console.log('\n5. Analyze: Events with maxAttendees < 20...');
    const smallEvents = await EventService.getEventsByMaxAttendees(20);
    console.log('Small events:', smallEvents.map(e => e.name));

    console.log('\n6. Analyze: Total ticket revenue for first event...');
    const allEvents = await EventService.getEvents({});
    if (allEvents.length > 0) {
      const revenue = await EventService.getTotalTicketRevenue(allEvents[0]._id.toString());
      console.log(`Total revenue for "${allEvents[0].name}": $${revenue.toFixed(2)}`);
    }

    console.log('\nDemo Complete\n');

  } catch (error) {
    console.error('Demo error:', error);
  } finally {
    await closeDB();
  }
}

demo();

