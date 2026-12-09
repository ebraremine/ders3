import { useState } from "react";
import { Link } from "react-router-dom";
import { useEvents } from "../context/EventsContext";
import { useAuth } from "../context/AuthContext";
import { formatDate } from "../utils/format-date";
import { getErrorMessage } from "../api/client";

export default function AdminPage() {
  const { events, loading, error, deleteEvent } = useEvents();
  const { user } = useAuth();
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string>("");

  async function handleDelete(id: string, title: string) {
    if (!window.confirm(`"${title}" silinsin mi?`)) return;

    setActionError("");
    setDeletingId(id);
    try {
      await deleteEvent(id);
    } catch (err) {
      setActionError(getErrorMessage(err));
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="admin-sayfasi">
      <h2 className="bolum-baslik">Etkinlik Yönetimi</h2>

      <div className="admin-ust-buton-alani">
        <Link to="/admin/new" className="buton buton-yeni">
          + Yeni etkinlik
        </Link>
      </div>

      {actionError && (
        <p className="hata-mesaj" role="alert">
          {actionError}
        </p>
      )}

      {loading ? (
        <p className="yukleniyor-mesaj">Yükleniyor...</p>
      ) : error ? (
        <p className="hata-mesaj" role="alert">
          {error}
        </p>
      ) : events.length === 0 ? (
        <p className="bos-mesaj">Henüz etkinlik yok.</p>
      ) : (
        <table className="tablo">
          <thead>
            <tr>
              <th>Etkinlik</th>
              <th>Tarih</th>
              <th>Kategori</th>
              <th>İşlemler</th>
            </tr>
          </thead>
          <tbody>
            {events.map((e) => {
              const isOwner = Boolean(user && user._id === e.owner);
              return (
                <tr key={e._id}>
                  <td data-baslik="Etkinlik">{e.title}</td>
                  <td data-baslik="Tarih">{formatDate(e.date)}</td>
                  <td data-baslik="Kategori">{e.category}</td>
                  <td className="islemler" data-baslik="İşlemler">
                    {isOwner ? (
                      <>
                        <Link
                          to={`/admin/${e._id}/edit`}
                          className="buton buton-duzenle"
                        >
                          Düzenle
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleDelete(e._id, e.title)}
                          className="buton buton-sil"
                          disabled={deletingId === e._id}
                        >
                          {deletingId === e._id ? "Siliniyor..." : "Sil"}
                        </button>
                      </>
                    ) : (
                      <span>—</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}