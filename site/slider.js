let slideIndex = 1;
// Sayfa yüklendiğinde slider'ı başlat
showSlides(slideIndex);

// İleri/Geri butonlarına tıklandığında çalışan fonksiyon
function plusSlides(n) {
  shwSlides(slideIndex += n);
}

// Noktalara tıklandığında çalışan fonksiyon (eğer kullanıyorsan)
function currentSlide(n) {
  shwSlides(slideIndex = n);
}

// Manuel (Butonla) Geçiş Fonksiyonu - İsmi talimata göre shwSlides yapıldı
function shwSlides(n) {
  let i;
  let slides = document.getElementsByClassName("mySlides");
  
  if (n > slides.length) {slideIndex = 1}    
  if (n < 1) {slideIndex = slides.length}
  
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";  
  }
  
  slides[slideIndex-1].style.display = "block";  
}

// Otomatik Geçiş Fonksiyonu - Sayfa açıldığında kendiliğinden başlar
function showSlides() {
  let i;
  let slides = document.getElementsByClassName("mySlides");
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";  
  }
  slideIndex++;
  if (slideIndex > slides.length) {slideIndex = 1}    
  slides[slideIndex-1].style.display = "block";  
  setTimeout(showSlides, 3000); // 3 saniyede bir resmi değiştirir
}