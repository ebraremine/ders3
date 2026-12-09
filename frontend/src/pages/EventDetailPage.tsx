import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import type { CampusEvent } from "../types/campus-event";
import { getEventById } from "../api/event-service";
import { getErrorMessage } from "../api/client";
import EventDetail from "../components/events/EventDetail";

export default function EventDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [event, setEvent] = useState<CampusEvent | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    if (!id) {
      setError("Kayıt bulunamadı.");
      setLoading(false);
      return;
    }

    let isMounted = true;

    async function loadEvent() {
      setLoading(true);
      setError("");
      try {
        const data = await getEventById(id!);
        if (isMounted) {
          setEvent(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(getErrorMessage(err));
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadEvent();

    return () => {
      isMounted = false;
    };
  }, [id]);

  if (loading) {
    return <p className="yukleniyor-mesaj">Yükleniyor...</p>;
  }

  if (error || !event) {
    return (
      <p className="hata-mesaj" role="alert">
        {error || "Etkinlik bulunamadı."}
      </p>
    );
  }

  return <EventDetail event={event} />;
}