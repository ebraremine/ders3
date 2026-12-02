import Event from "../models/event-model.js";

// Tüm etkinlikleri getirme (GET /events)
export const getAllEvents = async (req, res) => {
  try {
    const events = await Event.find();
    return res.status(200).json(events);
  } catch (error) {
    return res.status(500).json({ error: { message: error.message } });
  }
};

// Tek bir etkinliği getirme (GET /events/:id)
export const getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ error: { message: "Etkinlik bulunamadı." } });
    }
    return res.status(200).json(event);
  } catch (error) {
    return res.status(500).json({ error: { message: error.message } });
  }
};

// Yeni etkinlik oluşturma (POST /events)
export const createEvent = async (req, res) => {
  try {
    const eventData = {
      ...req.body,
      owner: req.user.id,
    };

    const event = await Event.create(eventData);
    return res.status(201).json(event);
  } catch (error) {
    return res.status(400).json({ error: { message: error.message } });
  }
};

// Etkinlik güncelleme (PATCH /events/:id)
export const updateEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ error: { message: "Etkinlik bulunamadı." } });
    }

    if (event.owner.toString() !== req.user.id) {
      return res.status(403).json({
        error: { message: "Bu etkinliği güncelleme yetkiniz yok." },
      });
    }

    const updates = { ...req.body };
    delete updates.owner;

    Object.assign(event, updates);
    await event.save();

    return res.status(200).json(event);
  } catch (error) {
    return res.status(400).json({ error: { message: error.message } });
  }
};

// Etkinlik silme (DELETE /events/:id)
export const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ error: { message: "Etkinlik bulunamadı." } });
    }

    if (event.owner.toString() !== req.user.id) {
      return res.status(403).json({
        error: { message: "Bu etkinliği silme yetkiniz yok." },
      });
    }

    await event.deleteOne();
    return res.status(204).send();
  } catch (error) {
    return res.status(500).json({ error: { message: error.message } });
  }
};