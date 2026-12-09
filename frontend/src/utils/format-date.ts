// Ekranda kartlarda ve detay sayfasında okunaklı tarih göstermek için ("15 Ekim 2026")
export function formatDate(dateString: string): string {
  if (!dateString) return "";
  const parts = dateString.split("-");
  if (parts.length !== 3) return dateString;

  // API'den GG-AA-YYYY ("15-10-2026") gelirse veya YYYY-AA-GG gelirse ikisini de doğru ayırır
  const [day, month, year] =
    parts[0].length === 4 ? [parts[2], parts[1], parts[0]] : parts;

  const months = [
    "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran",
    "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"
  ];
  const monthIndex = parseInt(month, 10) - 1;
  if (monthIndex < 0 || monthIndex > 11) return dateString;

  return `${parseInt(day, 10)} ${months[monthIndex]} ${year}`;
}

// API'den gelen GG-AA-YYYY ("15-10-2026") tarihini
// <input type="date"> kutusu için YYYY-AA-GG ("2026-10-15") biçimine çevirir
export function apiDateToInput(apiDate: string): string {
  if (!apiDate) return "";
  const parts = apiDate.split("-");
  if (parts.length !== 3) return apiDate;
  if (parts[0].length === 4) return apiDate;
  const [day, month, year] = parts;
  return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
}

// <input type="date"> kutusundan gelen YYYY-AA-GG ("2026-10-15") tarihini
// API'nin beklediği GG-AA-YYYY ("15-10-2026") biçimine çevirir
export function inputDateToApi(inputDate: string): string {
  if (!inputDate) return "";
  const parts = inputDate.split("-");
  if (parts.length !== 3) return inputDate;
  if (parts[2].length === 4) return inputDate;
  const [year, month, day] = parts;
  return `${day.padStart(2, "0")}-${month.padStart(2, "0")}-${year}`;
}