# Abonelik Tuzağı Dedektörü

Chrome’da `chrome://extensions` sayfasından geliştirici modunu aç. **Paketlenmemiş öğe yükle** ile yalnızca `extension/` klasörünü seç. Bir kullanım koşulları sayfasında uzantıyı aç, kendi Gemini anahtarını gir ve taramayı başlat. Rapor çıkana kadar pencereyi açık tut.

Seçim varsa yalnızca seçimi, yoksa ana belgenin innerText çıktısını Google Gemini’ye gönderir. Anahtar chrome.storage.session içinde tutulur. Silmek için alanı temizleyip dışına tıkla. Hassas sayfalarda kullanma. Tarayıcı iç sayfaları, iframe içerikleri ve 120.000 karakteri aşan girdiler kapsam dışıdır.

Gemini Flash çıktısı yerelde alan, tür, uzunluk ve kategori açısından kontrol edilir. Birebir eşleşmeyen alıntılar atılır. Her benzersiz kesin kategori 20 puandır. Belirsiz bulgu 0 puandır. Skor olasılık değildir. Alıntı doğrulaması yorumun doğruluğunu garanti etmez. Gizli HTML örneği tüm komut enjeksiyonlarına karşı koruma sağlamaz. Hukuki tavsiye değildir.

## Tekrarlama

- Node 22 veya 24 ile `npm ci`, ardından `npm test` ve `npm run e2e`.
- Cypress Electron’da gerçek popup ve HTML üzerinde Chrome API’lerini ve Gemini yanıtını taklit eder. Video cypress/videos altında oluşur. Chrome kurulumu ve canlı API ayrıca denenmelidir.
- `node tests/eval.mjs` çevrimdışı kontrol tablosunu üretir. Kaynaklar [EVAL.md](EVAL.md) içinde. Beş kesit test kodunda yer alır. Bu kurallar uzantıda kullanılmaz.
- Yerel terminalde GEMINI_API_KEY tanımlandıktan sonra `node tests/eval.mjs --live > GEMINI.md` aynı kesitleri canlı modelle ölçer. Anahtarı dosyaya veya Git’e ekleme.
- Gizli talimat örneğini Chrome’da denemek için proje dizininden `python3 -m http.server 8080 --bind 127.0.0.1 --directory tests` çalıştır ve http://127.0.0.1:8080/trap.html adresini aç.

## Etkileşimli önizleme

`demo/index.html` dosyasını tarayıcıda aç. Üç örnekten birini seç veya kendi metnini girip **Metni tara** düğmesine bas. Bu bağımsız önizleme, Gemini çağrısı yapmadan sınırlı anahtar kelimelerle çalışır. EVAL.md ölçümünde kullanılan kurallardan farklıdır.
