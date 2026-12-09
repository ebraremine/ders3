import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import type { CampusEvent, Category } from "../types/campus-event";
import {
  getEvents,
  createEvent,
  updateEvent as updateEventApi,
  deleteEvent as deleteEventApi,
  type EventQueryParams,
} from "../api/event-service";
import { getErrorMessage } from "../api/client";
import { inputDateToApi } from "../utils/format-date";

export interface EventFormData {
  title: string;
  category: string;
  capacity: number | string;
  date: string;
  time?: string;
  location: string;
  description: string;
  image?: string;
}

interface EventsContextValue {
  events: CampusEvent[];
  loading: boolean;
  error: string;
  fetchEvents: (params?: EventQueryParams) => Promise<void>;
  addEvent: (data: EventFormData) => Promise<void>;
  updateEvent: (id: string, data: EventFormData) => Promise<void>;
  deleteEvent: (id: string) => Promise<void>;
}

const EventsContext = createContext<EventsContextValue | null>(null);

export function EventsProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  const fetchEvents = useCallback(async (params?: EventQueryParams) => {
    setLoading(true);
    setError("");
    try {
      const data = await getEvents(params);
      setEvents(data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  async function addEvent(data: EventFormData) {
    const payload = {
      title: data.title.trim(),
      category: data.category as Category,
      capacity: Number(data.capacity),
      date: inputDateToApi(data.date),
      time: data.time || "14:00",
      location: data.location.trim(),
      description: data.description.trim(),
      image: data.image || "/afis.svg",
    };

    const created = await createEvent(payload);
    setEvents((prev) => [...prev, created]);
  }

  async function updateEvent(id: string, data: EventFormData) {
    const payload = {
      title: data.title.trim(),
      category: data.category as Category,
      capacity: Number(data.capacity),
      date: inputDateToApi(data.date),
      time: data.time || "14:00",
      location: data.location.trim(),
      description: data.description.trim(),
      image: data.image || "/afis.svg",
    };

    const updated = await updateEventApi(id, payload);
    setEvents((prev) => prev.map((e) => (e._id === id ? updated : e)));
  }

  async function deleteEvent(id: string) {
    await deleteEventApi(id);
    setEvents((prev) => prev.filter((e) => e._id !== id));
  }

  return (
    <EventsContext.Provider
      value={{
        events,
        loading,
        error,
        fetchEvents,
        addEvent,
        updateEvent,
        deleteEvent,
      }}
    >
      {children}
    </EventsContext.Provider>
  );
}

export function useEvents() {
  const value = useContext(EventsContext);
  if (value === null) {
    throw new Error("useEvents bir EventsProvider içinde kullanılmalıdır.");
  }
  return value;
}