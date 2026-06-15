# 🐾 Perla Pet Kuaförü Kadıköy

Kadıköy Kozyatağı'nda profesyonel pet kuaförü ve petshop hizmeti veren
**Perla Pet Kuaförü** için tasarlanmış çok sayfalı, statik web sitesi.

Sıcak/editoryal tasarım dili · turuncu-krem-espresso palet + doğal adaçayı aksanı ·
Fraunces (serif) + Inter (sans) tipografi · tamamen responsive ve erişilebilir.

## Sayfalar
| Sayfa | Dosya |
|------|-------|
| Ana Sayfa | `index.html` |
| Hizmetler (Pet Kuaför · Petshop) | `hizmetler.html` |
| Hakkımızda | `hakkimizda.html` |
| Galeri | `galeri.html` |
| İletişim & Randevu | `iletisim.html` |

## Öne çıkanlar
- **Çalışan randevu formu** → girilen bilgiler otomatik WhatsApp mesajına dönüşür (0543 689 64 63)
- Her sayfada telefon/WhatsApp CTA'ları + yüzen WhatsApp butonu
- Gömülü Google Harita, gerçek adres ve çalışma saatleri
- Kayan güven şeridi, el çizimi doodle'lar, scroll animasyonları
- Görseller için yerel→demo→degrade fallback (asla kırık görsel çıkmaz)
- Erişilebilirlik: kontrast, focus halkaları, aria etiketleri, `prefers-reduced-motion`

## Teknoloji
- HTML + [Tailwind CSS](https://tailwindcss.com) (Play CDN — kurulum/build gerektirmez)
- Paylaşımlı `assets/site.css` ve `assets/site.js`
- Bağımlılık yok, statik dosyalar

## Çalıştırma
Herhangi bir statik sunucu yeterli:
```bash
npx serve .
# veya dosyayı doğrudan tarayıcıda açın: index.html
```

## Fotoğraflar
Kendi fotoğraflarınızı `images/` klasörüne bırakın — detaylar için
[`images/README.md`](images/README.md). Eklenmemiş görseller için zarif demo
görseller gösterilir.

## Yayına alma
Klasörü olduğu gibi [Netlify](https://netlify.com) veya [Vercel](https://vercel.com)
üzerine sürükle-bırak ile yayınlayabilirsiniz (build adımı yok).

---
İletişim: Kozyatağı, Şakacı Sk. 17-19/B, 34742 Kadıköy/İstanbul · 0543 689 64 63
