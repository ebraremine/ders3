import { useState, useEffect, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useEvents } from "../context/EventsContext";
import { useAuth } from "../context/AuthContext";
import { getEventById } from "../api/event-service";
import { getErrorMessage } from "../api/client";
import type { CampusEvent, EventFormData } from "../types/campus-event";
import EventForm from "../components/forms/EventForm";

function toInputDate(dateStr: string): string {
  if (!dateStr) return "";
  const ddmmyyyy = /^(\d{2})-(\d{2})-(\d{4})$/.exec(dateStr.trim());
  if (ddmmyyyy) {
    return `${ddmmyyyy[3]}-${ddmmyyyy[2]}-${ddmmyyyy[1]}`;
  }
  return dateStr.slice(0, 10);
}

export default function EditEventPage() {
  const { id } = useParams<{ id: string }>();
  const { updateEvent } = useEvents();
  const { user } = useAuth();
  const navigate = useNavigate();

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
    setLoading(true);
    setError("");

    getEventById(id)
      .then((data) => {
        if (isMounted) setEvent(data);
      })
      .catch((err) => {
        if (isMounted) setError(getErrorMessage(err));
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [id]);

  const initialData: EventFormData | null = useMemo(() => {
    if (!event) return null;
    return {
      title: event.title,
      category: event.category,
      capacity: String(event.capacity),
      date: toInputDate(event.date),
      time: event.time,
      location: event.location,
      description: event.description,
      image: event.image,
    };
  }, [event]);

  if (loading) {
    return <p className="yukleniyor-mesaj">Yükleniyor...</p>;
  }

  if (error || !event || !initialData) {
    return (
      <p className="hata-mesaj" role="alert">
        {error || "Etkinlik bulunamadı."}
      </p>
    );
  }

  if (user && user._id !== event.owner) {
    return (
      <p className="hata-mesaj" role="alert">
        Bu etkinliği düzenleme yetkiniz yok.
      </p>
    );
  }

  async function handleSubmit(data: EventFormData) {
    if (!id) return;
    await updateEvent(id, data);
    navigate("/admin");
  }

  return (
    <div className="form-sayfasi">
      <h2 className="bolum-baslik">Etkinliği Düzenle</h2>
      <EventForm
        initialData={initialData}
        submitText="Güncelle"
        onSubmit={handleSubmit}
      />
    </div>
  );
}