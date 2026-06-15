# 🐾 Doğa Petshop & Pet Kuaförü Şişli

Şişli'nin merkezinde veteriner sağlık kontrolü, profesyonel pet kuaför ve petshop
hizmeti veren **Doğa Petshop** için tasarlanmış çok sayfalı, statik web sitesi.

Sıcak/editoryal tasarım dili · turuncu-krem-espresso palet + doğal adaçayı aksanı ·
Fraunces (serif) + Inter (sans) tipografi · tamamen responsive ve erişilebilir.

## Sayfalar
| Sayfa | Dosya |
|------|-------|
| Ana Sayfa | `index.html` |
| Hizmetler (Veteriner · Kuaför · Petshop) | `hizmetler.html` |
| Hakkımızda | `hakkimizda.html` |
| Galeri | `galeri.html` |
| İletişim & Randevu | `iletisim.html` |

## Öne çıkanlar
- **Çalışan randevu formu** → girilen bilgiler otomatik WhatsApp mesajına dönüşür (0535 796 70 90)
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
İletişim: Halide Edip Adıvar, Darülaceze Cd. No:23/1, 34382 Şişli/İstanbul · 0535 796 70 90
