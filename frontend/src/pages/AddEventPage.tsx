import { useNavigate } from "react-router-dom";
import { useEvents } from "../context/EventsContext";
import type { EventFormData } from "../types/campus-event";
import EventForm from "../components/forms/EventForm";

const emptyForm: EventFormData = {
  title: "",
  category: "",
  capacity: "",
  date: "",
  time: "",
  location: "",
  description: "",
};

export default function AddEventPage() {
  const { addEvent } = useEvents();
  const navigate = useNavigate();

  async function handleSubmit(data: EventFormData) {
    const result: unknown = await addEvent(data);
    if (
      result &&
      typeof result === "object" &&
      "_id" in result &&
      typeof (result as { _id?: unknown })._id === "string"
    ) {
      navigate(`/events/${(result as { _id: string })._id}`);
    } else {
      navigate("/admin");
    }
  }

  return (
    <div className="form-sayfasi">
      <h2 className="bolum-baslik">Etkinlik Ekle</h2>
      <EventForm initialData={emptyForm} submitText="Kaydet" onSubmit={handleSubmit} />
    </div>
  );
}