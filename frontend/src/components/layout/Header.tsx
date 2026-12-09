import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useEvents } from "../../context/EventsContext";
import type { CampusEvent } from "../../types/campus-event";
import { getEventById } from "../../api/event-service";

export default function Header() {
  const location = useLocation();
  const { events } = useEvents();
  const [fetchedEvent, setFetchedEvent] = useState<CampusEvent | null>(null);

  // Eğer /events/:id detay sayfasındaysak adresteki id'yi alalım
  const match = location.pathname.match(/^\/events\/([^/]+)$/);
  const eventId = match ? match[1] : null;

  const eventFromContext = eventId
    ? events.find((e) => e._id === eventId) ?? null
    : null;

  useEffect(() => {
    if (!eventId || eventFromContext) {
      setFetchedEvent(null);
      return;
    }

    let isMounted = true;
    getEventById(eventId)
      .then((data) => {
        if (isMounted) setFetchedEvent(data);
      })
      .catch(() => {
        if (isMounted) setFetchedEvent(null);
      });

    return () => {
      isMounted = false;
    };
  }, [eventId, eventFromContext]);

  const currentEvent = eventFromContext || fetchedEvent;

  return (
    <header className="site-baslik">
      {currentEvent ? (
        <>
          <h1>{currentEvent.title}</h1>
          <p>
            {currentEvent.category} · {currentEvent.location}
          </p>
        </>
      ) : (
        <>
          <h1>Kampüs Etkinlikleri</h1>
          <p>Fakültedeki seminer, atölye ve söyleşileri tek yerden takip edin.</p>
        </>
      )}
    </header>
  );
}