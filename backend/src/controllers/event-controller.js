import Event from "../models/event-model.js";

// GG-AA-YYYY ("15-10-2026") veya Date biçimindeki tarihi Date nesnesine çevirir
function parseEventDate(dateVal) {
  if (!dateVal) return new Date(0);
  if (dateVal instanceof Date) return dateVal;
  const parts = String(dateVal).split("-");
  if (parts.length === 3 && parts[2].length === 4) {
    const [day, month, year] = parts;
    return new Date(Number(year), Number(month) - 1, Number(day));
  }
  return new Date(dateVal);
}

// Yaklaşan etkinlikleri getirme (GET /events/upcoming)
export const getUpcomingEvents = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const allEvents = await Event.find();
    const upcoming = allEvents
      .filter((event) => parseEventDate(event.date) >= today)
      .sort((a, b) => parseEventDate(a.date) - parseEventDate(b.date))
      .slice(0, 3);

    return res.status(200).json(upcoming);
  } catch (error) {
    return res.status(500).json({ error: { message: error.message } });
  }
};

// Tüm etkinlikleri getirme ve arama/kategori süzme (GET /events)
export const getAllEvents = async (req, res) => {
  try {
    const { search, category } = req.query;
    const filter = {};

    if (category && category.trim() !== "") {
      filter.category = category.trim();
    }

    if (search && search.trim() !== "") {
      const regex = new RegExp(search.trim(), "i");
      filter.$or = [
        { title: regex },
        { description: regex },
        { location: regex },
      ];
    }

    const events = await Event.find(filter);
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
    if (error.name === "CastError") {
      return res.status(404).json({ error: { message: "Etkinlik bulunamadı." } });
    }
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