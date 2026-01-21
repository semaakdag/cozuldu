import { type GoldPrice } from "@shared/schema";
import PriceItem from "./price-item";

interface GoldPricesTabProps {
  goldPrices: GoldPrice[];
  isLoading: boolean;
  error: any;
}
// MODERN HEADER COMPONENT - Tablo yapısı korundu
function PriceHeader() {
  return (
    <div className="flex bg-gradient-to-r from-blue-500/10 to-blue-600/5 px-4 py-3 border-b border-blue-500/20 font-semibold text-sm text-gray-800 sticky top-0 z-10">
      <div className="flex-1 text-left font-medium">BİRİM</div>
      <div className="w-24 text-center font-medium text-emerald-600">ALIŞ</div>
      <div className="w-24 text-center font-medium text-rose-600">SATIŞ</div>
    </div>
  );
}

export default function GoldPricesTab({ goldPrices, isLoading, error }: GoldPricesTabProps) {
  return (
    <div className="h-full flex flex-col">
      {/* Üst Başlık - Modern */}
      <div className="flex-shrink-0 bg-white sticky top-2 z-20 pb-4 pl-4 pr-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900npm run dev
            ">Altın Fiyatları</h2>
            <p className="text-gray-500 text-sm mt-1">Güncel piyasa değerleri</p>
          </div>
          <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg flex items-center justify-center shadow-sm">
            <i className="fas fa-coins text-white text-sm"></i>
          </div>
        </div>
      </div>

      {/* İçerik Alanı - Tablo yapısı aynı kaldı */}
      <div className="flex-1 flex flex-col min-h-0">
        {isLoading && (
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-secondary"></div>
            <span className="ml-2 text-gray-600">Veriler güncelleniyor...</span>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
            <div className="flex items-center">
              <i className="fas fa-exclamation-triangle text-red-500 mr-2"></i>
              <span className="text-red-700">
                Altın fiyatları yüklenirken bir hata oluştu. Lütfen internet bağlantınızı kontrol edin ve tekrar deneyin.
              </span>
            </div>
          </div>
        )}

        {!isLoading && !error && goldPrices.length === 0 && (
          <div className="text-center py-8">
            <i className="fas fa-inbox text-gray-400 text-4xl mb-4"></i>
            <p className="text-gray-500">Henüz altın fiyatı verisi bulunmuyor.</p>
          </div>
        )}

        {/* Tablo Container - Aynı kaldı, sadece başlık değişti */}
        {!isLoading && !error && goldPrices.length > 0 && (
          <div className="flex-1 flex flex-col min-h-0 border border-gray-200 rounded-lg bg-white">
            {/* TABLO BAŞLIKLARI - MODERN VERSIYON */}
            <PriceHeader />
            
            {/* TABLO İÇERİĞİ - AYNEN KALDI */}
            <div className="flex-1 overflow-y-auto">
              <div className="space-y-0">
                {goldPrices.map((item) => (
                  <PriceItem key={item.id} item={item} />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}