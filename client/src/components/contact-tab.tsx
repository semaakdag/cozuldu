export default function ContactTab() {
  return (
    <div className="p-4">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-primary mb-4">İletişim Bilgileri</h2>
        
        <div className="space-y-4">
          {/* Phone */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                <i className="fas fa-phone text-white text-lg"></i>
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-primary">Telefon</h3>
                <a 
                  href="tel:+903842131388" 
                  className="text-secondary hover:underline"
                >
                0384 213 13 88
                </a>
              </div>
            </div>
          </div>

          {/* Email */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
                <i className="fas fa-envelope text-white text-lg"></i>
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-primary">E-posta</h3>
                <a 
                  href="mailto:info@pamukcu.com" 
                  className="text-secondary hover:underline"
                >
                  info@pamukcu.com
                </a>
              </div>
            </div>
          </div>

          {/* Address & Map */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center">
                <i className="fas fa-map-marker-alt text-white text-lg"></i>
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-primary">Adres</h3>
                <p className="text-gray-600 text-sm">
                  Camicedit, Tahmis Cd. NO: 6, 50040 Nevşehir Merkez/Nevşehir
                </p>
              </div>
            </div>
            {/* Map placeholder */}
            <div className="w-full h-32 bg-gray-200 rounded-lg flex items-center justify-center">
           
               
        
  <iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3117.108625195493!2d34.711130075671626!3d38.623382062826344!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x152a6e6951f4b475%3A0x589cd14adc52d757!2sPamuk%C3%A7u%20Sarrafiye!5e0!3m2!1str!2str!4v1754511339290!5m2!1str!2str"
    width="100%"
    height="100%"
    style={{ border: 0 }}
    allowFullScreen
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
    title="Pamukçu Sarrafiye Konumu"
  ></iframe>

            </div>
          </div>

          {/* Social Media */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <h3 className="font-semibold text-primary mb-3">Sosyal Medya</h3>
            <div className="flex space-x-4">
              <a 
                href="https://www.facebook.com/PamukcuAltin/?locale=tr_TR" 
                className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white hover:bg-blue-700 transition-colors"
              >
                <i className="fab fa-facebook-f"></i>
              </a>
        
              <a 
                href="https://www.instagram.com/pamukcualtin1967/" 
                className="w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center text-white hover:bg-pink-700 transition-colors"
              >
                <i className="fab fa-instagram"></i>
              </a>
        <a 
  href="https://wa.me/905435865656" 
  className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center text-white hover:bg-green-700 transition-colors"
  target="_blank" // Yeni sekmede açılması için
  rel="noopener noreferrer" // Güvenlik için
>
  <i className="fab fa-whatsapp"></i>
</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
