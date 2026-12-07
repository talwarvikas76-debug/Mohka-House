/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { OriginBrewSection } from './components/OriginBrewSection';
import { StoryVisitSection } from './components/StoryVisitSection';
import { Footer } from './components/Footer';
import { CustomizerModal } from './components/CustomizerModal';
import { OrderBagDrawer } from './components/OrderBagDrawer';
import {
  CartLineItem,
  DrinkCustomization,
  MENU_ITEMS,
  MenuItem,
  PickupOrder,
  calculateCustomizedPrice,
  formatCustomizationSummary,
} from './data/mohkaData';

const BAG_STORAGE_KEY = 'mohka_house_bag_v1';
const ORDER_STORAGE_KEY = 'mohka_house_last_order_v1';
const OAKLAND_TAX_RATE = 0.1025;

function loadStoredBag(): CartLineItem[] {
  try {
    const raw = window.localStorage.getItem(BAG_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadStoredOrder(): PickupOrder | null {
  try {
    const raw = window.localStorage.getItem(ORDER_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as PickupOrder;
  } catch {
    return null;
  }
}

export default function App() {
  const [bagItems, setBagItems] = useState<CartLineItem[]>(() => loadStoredBag());
  const [lastOrder, setLastOrder] = useState<PickupOrder | null>(() => loadStoredOrder());
  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bagItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [bagItems]);

  useEffect(() => {
    try {
      if (lastOrder) {
        window.localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(lastOrder));
      } else {
        window.localStorage.removeItem(ORDER_STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [lastOrder]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const totalBagCount = bagItems.reduce((sum, line) => sum + line.quantity, 0);

  const handleAddToBag = (
    item: MenuItem,
    customization: DrinkCustomization,
    quantity: number
  ) => {
    const unitPrice = calculateCustomizedPrice(item, customization);
    const summary = formatCustomizationSummary(item, customization);
    const lineId = `${item.id}::${summary}`;

    setBagItems((prev) => {
      const existingIndex = prev.findIndex((line) => line.lineId === lineId);
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }
      return [
        ...prev,
        {
          lineId,
          itemId: item.id,
          name: item.name,
          category: item.category,
          image: item.image,
          unitPrice,
          quantity,
          summary,
          customization,
        },
      ];
    });

    setToastMessage(`Added ${quantity} × ${item.name} to your pickup bag`);
  };

  const handleQuickAdd = (item: MenuItem) => {
    const defaultCustomization: DrinkCustomization = {
      size: '12oz',
      temperature: item.defaultTemp ?? 'hot',
      spice: item.defaultSpice ?? 'traditional',
      sweetness: item.defaultSweetness ?? 'light',
      milk: item.defaultMilk ?? 'whole',
      warming: item.servedChilled ? 'room-temp' : 'warmed',
      note: '',
    };
    handleAddToBag(item, defaultCustomization, 1);
  };

  const handleAddPairing = (drink: MenuItem, food: MenuItem) => {
    handleQuickAdd(drink);
    handleQuickAdd(food);
    setToastMessage(`Added ${drink.name} + ${food.name} pairing to your pickup bag`);
  };

  const handleUpdateQuantity = (lineId: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((line) =>
          line.lineId === lineId ? { ...line, quantity: line.quantity + delta } : line
        )
        .filter((line) => line.quantity > 0)
    );
  };

  const handleRemoveLine = (lineId: string) => {
    setBagItems((prev) => prev.filter((line) => line.lineId !== lineId));
  };

  const handleSubmitOrder = (
    customerName: string,
    customerPhone: string,
    pickupSlot: string
  ) => {
    const subtotal = bagItems.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0);
    const tax = subtotal * OAKLAND_TAX_RATE;
    const total = subtotal + tax;
    const orderNumber = `MH-${Math.floor(1000 + Math.random() * 9000)}`;

    const confirmed: PickupOrder = {
      orderNumber,
      customerName,
      customerPhone,
      pickupSlot,
      placedAt: new Date().toISOString(),
      items: bagItems,
      subtotal,
      tax,
      total,
    };

    setLastOrder(confirmed);
    setBagItems([]);
    setToastMessage(`Pickup order #${orderNumber} confirmed`);
  };

  const handleCustomizeById = (menuItemId: string) => {
    const target = MENU_ITEMS.find((item) => item.id === menuItemId) ?? MENU_ITEMS[0];
    setCustomizingItem(target);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F1E9] text-[#1E1612]">
      <Header bagCount={totalBagCount} onOpenBag={() => setBagOpen(true)} />

      <main className="flex-1">
        <HeroSection onOpenFeaturedDrink={() => handleCustomizeById('mufawar')} />
        <MenuSection
          onSelectItemToCustomize={(item) => setCustomizingItem(item)}
          onQuickAdd={handleQuickAdd}
          onAddPairing={handleAddPairing}
        />
        <OriginBrewSection onCustomizeBrewById={handleCustomizeById} />
        <StoryVisitSection />
      </main>

      <Footer />

      <CustomizerModal
        item={customizingItem}
        onClose={() => setCustomizingItem(null)}
        onAddToBag={handleAddToBag}
      />

      <OrderBagDrawer
        isOpen={bagOpen}
        items={bagItems}
        lastConfirmedOrder={lastOrder}
        onClose={() => setBagOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveLine={handleRemoveLine}
        onSubmitOrder={handleSubmitOrder}
        onStartNewOrder={() => setLastOrder(null)}
      />

      {/* Non-intrusive confirmation toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-3 px-4 py-3 rounded-xl bg-[#1C1410] text-[#FAF7F2] border border-[#3E2F25] shadow-xl text-sm"
        >
          <Check className="w-4 h-4 text-[#D6AE72] shrink-0" strokeWidth={2} />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setBagOpen(true);
            }}
            className="text-xs font-semibold text-[#D6AE72] hover:text-[#FAF7F2] underline underline-offset-4 pl-1 cursor-pointer whitespace-nowrap"
          >
            View Bag
          </button>
        </div>
      )}
    </div>
  );
}
