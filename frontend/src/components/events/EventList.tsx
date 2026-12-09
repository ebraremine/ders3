import type { CampusEvent } from "../../types/campus-event";
import EventCard from "./EventCard";

interface EventListProps {
  events: CampusEvent[];
  emptyMessage?: string;
}

export default function EventList({
  events,
  emptyMessage = "Henüz etkinlik yok.",
}: EventListProps) {
  if (events.length === 0) {
    return <p className="bos-mesaj">{emptyMessage}</p>;
  }

  return (
    <div className="etkinlik-izgara">
      {events.map((e) => (
        <EventCard key={e._id} event={e} />
      ))}
    </div>
  );
}