import { type GoldPrice, type CurrencyPrice } from "@shared/schema";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface PriceItemProps {
  item: GoldPrice | CurrencyPrice;
}

const formatPrice = (price: string): string => {
  if (!price) return "-";

  let value = parseFloat(price.replace(",", "."));
  if (isNaN(value)) return price;

  let [integer, decimal] = value.toFixed(2).split(".");
  integer = parseInt(integer).toLocaleString("tr-TR");
  return `${integer},${decimal}`;
};

// PRICE ROW COMPONENT - AYNI KALDI
export default function PriceItem({ item }: PriceItemProps) {
  const cleanedChange = item.change ?? "0";
  const changeValue = parseFloat(cleanedChange.replace(/[^\d.-]/g, "")) || 0;

  const isPositive = changeValue > 0;
  const isNegative = changeValue < 0;
  const isNeutral = changeValue === 0;

  return (
    <div className="flex items-center bg-white px-4 py-3 border-b border-gray-200 min-h-[60px]">
      
      {/* Birim ve Yüzde */}
      <div className="flex-1 flex flex-col">
        <span className="font-semibold text-gray-900 text-sm">{item.name}</span>
        <div
          className={`flex items-center mt-1 text-[10px] font-medium
            ${isPositive ? "text-green-600" : isNegative ? "text-red-600" : "text-gray-500"}`}
        >
          {isPositive && <TrendingUp className="w-3 h-3 mr-1" />}
          {isNegative && <TrendingDown className="w-3 h-3 mr-1" />}
          {isNeutral && <Minus className="w-3 h-3 mr-1" />}
          <span>{cleanedChange.includes("%") ? cleanedChange : `${cleanedChange}%`}</span>
        </div>
      </div>

      {/* Alış */}
      <div className="w-24 text-center flex items-center justify-center">
        <span className="font-bold text-gray-900 text-base">{formatPrice(item.buyPrice)}</span>
      </div>

      {/* Satış */}
      <div className="w-24 text-center flex items-center justify-center">
        <span className="font-bold text-gray-900 text-base">{formatPrice(item.sellPrice)}</span>
      </div>

    </div>
  );
}