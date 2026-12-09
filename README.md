# Haritada Notlar

Bulunduğun konuma fotoğraflı not bırakabildiğin, notların harita üzerinde gösterildiği uygulama.

![Uygulama ekranı](docs/ekran.png)

## Neler var

- `react-native-maps` ile harita ve işaretçiler
- `@react-native-community/geolocation` ile anlık konum
- `react-native-image-crop-picker` ile fotoğraf seçme
- Firebase Auth + Firestore ile kullanıcıya özel notlar
- Formik + Yup ile not formu

## Kurulum

Bu proje Firebase kullanır. Kendi Firebase projenden indirdiğin `google-services.json` dosyasını `android/app/` klasörüne koy (güvenlik nedeniyle repoya eklenmedi).

Harita için `android/app/src/main/AndroidManifest.xml` içindeki `YOUR_GOOGLE_MAPS_API_KEY` yerine kendi Google Maps API anahtarını yaz.

```bash
npm install
npx react-native start
npx react-native run-android
```
