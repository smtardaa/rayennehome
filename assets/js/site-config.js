/*
 * Rayenne Home — İşletme bilgileri (TEK DÜZENLEME NOKTASI)
 * -----------------------------------------------------------
 * Sitedeki iletişim bilgileri buradan okunur. HTML'deki aynı metinler
 * yalnızca JavaScript kapalıyken görünen yedek içeriktir.
 *
 * "ornek" listesindeki alanlar doğrulanmamış / örnek bilgidir: sitede yanlarında
 * "Örnek" etiketi görünür ve form, numara örnek olduğu sürece WhatsApp'ı açmaz.
 * Gerçek bilgiyi girdikten sonra ilgili alanı "ornek" listesinden silin.
 */
window.SITE_CONFIG = {
     firma: "Rayenne Home",

     adres: "Ankara, Türkiye",
     haritaSorgusu: "Ankara",              // Google Haritalar'da aranacak tam adres

     telefon: "+90 555 555 55 55",         // Görünen biçim
     telefonLink: "+905555555555",         // tel: bağlantısı (boşluksuz)

     whatsapp: "905555555555",             // wa.me için: ülke kodu + numara, başında + olmadan
     whatsappGorunen: "+90 555 555 55 55",

     eposta: "info@rayenna.com",

     instagram: "rayenna",                 // @ olmadan kullanıcı adı

     calismaSaatleri: "Hafta içi: 09:00 - 18:00",

     // Doğrulanmamış / örnek alanlar. Gerçek bilgi girildikçe buradan çıkarın.
     ornek: ["telefon", "whatsapp", "eposta", "instagram"]
};
