import { useState, useEffect } from "react";
import { useEvents } from "../context/EventsContext";
import type { Category } from "../types/campus-event";
import EventFilter from "../components/events/EventFilter";
import EventList from "../components/events/EventList";

export default function EventsPage() {
  const { events, loading, error, fetchEvents } = useEvents();
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category | "">("");

  const categories: Category[] = ["Seminer", "Atölye", "Söyleşi", "Yarışma"];

  useEffect(() => {
    fetchEvents({
      search: searchText,
      category: selectedCategory,
    });
  }, [searchText, selectedCategory, fetchEvents]);

  const isFiltered = searchText.trim() !== "" || selectedCategory !== "";

  return (
    <div className="etkinlikler-sayfasi">
      <h2 className="bolum-baslik">Tüm Etkinlikler</h2>
      <EventFilter
        searchText={searchText}
        onSearchChange={setSearchText}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        categories={categories}
      />

      {loading ? (
        <p className="yukleniyor-mesaj">Yükleniyor...</p>
      ) : error ? (
        <p className="hata-mesaj" role="alert">
          {error}
        </p>
      ) : (
        <EventList
          events={events}
          emptyMessage={
            isFiltered
              ? "Aramanıza uygun etkinlik bulunamadı."
              : "Henüz etkinlik yok."
          }
        />
      )}
    </div>
  );
}