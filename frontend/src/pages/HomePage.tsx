import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import type { CampusEvent } from "../types/campus-event";
import { getUpcomingEvents } from "../api/event-service";
import { getErrorMessage } from "../api/client";
import EventList from "../components/events/EventList";

export default function HomePage() {
  const [upcoming, setUpcoming] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    let isMounted = true;

    async function loadUpcoming() {
      setLoading(true);
      setError("");
      try {
        const data = await getUpcomingEvents();
        if (isMounted) {
          setUpcoming(data);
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

    loadUpcoming();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="ana-sayfa">
      <h2 className="bolum-baslik">Yaklaşan Etkinlikler</h2>

      {loading ? (
        <p className="yukleniyor-mesaj">Yükleniyor...</p>
      ) : error ? (
        <p className="hata-mesaj" role="alert">
          {error}
        </p>
      ) : (
        <EventList events={upcoming} />
      )}

      <div className="merkez-buton" style={{ marginTop: "1.5rem", textAlign: "center" }}>
        <Link to="/events" className="buton">
          Tüm Etkinlikleri Gör
        </Link>
      </div>
    </div>
  );
}