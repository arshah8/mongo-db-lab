import express from 'express';
import { ObjectId } from 'mongodb';
import { EventService } from '../models/events.js';

const router = express.Router();

router.post('/events', async (req, res) => {
  try {
    const result = await EventService.createEvent(req.body);
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/events', async (req, res) => {
  try {
    const { category, dateAfter } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (dateAfter) filter.date = { $gt: new Date(dateAfter) };
    const events = await EventService.getEvents(filter);
    res.json(events);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/events/:eventId', async (req, res) => {
  try {
    const { eventId } = req.params;
    const event = await EventService.getEvents({ _id: new ObjectId(eventId) });
    if (event.length === 0) {
      return res.status(404).json({ error: 'Event not found' });
    }
    const currentMax = event[0].maxAttendees;
    const result = await EventService.updateEvent(
      { _id: new ObjectId(eventId) },
      { maxAttendees: currentMax + 10 }
    );
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/events', async (req, res) => {
  try {
    const result = await EventService.deleteEvent({ name: req.query.name });
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/registrations', async (req, res) => {
  try {
    const result = await EventService.createRegistration(req.body);
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/registrations', async (req, res) => {
  try {
    const registrations = await EventService.getRegistrations(req.query);
    res.json(registrations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/events/max-attendees/:count', async (req, res) => {
  try {
    const events = await EventService.getEventsByMaxAttendees(parseInt(req.params.count));
    res.json(events);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/events/:eventId/revenue', async (req, res) => {
  try {
    const revenue = await EventService.getTotalTicketRevenue(new ObjectId(req.params.eventId).toString());
    res.json({ totalRevenue: revenue });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;

