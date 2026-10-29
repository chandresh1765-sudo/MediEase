import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Medicine, Pharmacy, Prescription } from '../../types';
import {
  Search,
  Pill,
  Store,
  ShieldCheck,
  AlertTriangle,
  Clock,
  MapPin,
  CheckCircle2,
  ShoppingCart,
  Plus,
  Minus,
  Trash2,
  FileText,
  Truck,
  ArrowRight,
  Sparkles,
  Info,
  X
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface CartItem {
  medicine: Medicine;
  quantity: number;
}

interface MedicineDiscoveryPageProps {
  prefilledPrescription?: Prescription | null;
  onNavigate: (page: string) => void;
}

export const MedicineDiscoveryPage: React.FC<MedicineDiscoveryPageProps> = ({
  prefilledPrescription,
  onNavigate
}) => {
  const {
    medicines,
    pharmacies,
    inventory,
    prescriptions,
    currentUser,
    orders,
    createMedicineOrder
  } = useApp();

  const [searchQuery, setSearchQuery] = useState(
    prefilledPrescription ? prefilledPrescription.medicines[0]?.medicineName || '' : ''
  );
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedPharmacyId, setSelectedPharmacyId] = useState<string>('pharm-1'); // Default to Sanjeevani Medicos

  // Cart State
  const [cart, setCart] = useState<CartItem[]>(() => {
    if (prefilledPrescription && prefilledPrescription.medicines.length > 0) {
      // Pre-fill cart from prescribed medicines!
      const initialItems: CartItem[] = [];
      prefilledPrescription.medicines.forEach((pm) => {
        const found = medicines.find(
          (m) =>
            m.name.toLowerCase().includes(pm.medicineName.toLowerCase()) ||
            pm.medicineName.toLowerCase().includes(m.name.toLowerCase())
        );
        if (found) {
          initialItems.push({ medicine: found, quantity: 1 });
        }
      });
      return initialItems;
    }
    return [];
  });

  // Selected prescription from vault for required check
  const [attachedPrescriptionId, setAttachedPrescriptionId] = useState<string>(
    prefilledPrescription ? prefilledPrescription.id : prescriptions[0]?.id || ''
  );

  // Checkout modal
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [deliveryType, setDeliveryType] = useState<'home_delivery' | 'pickup'>('home_delivery');
  const [deliveryAddress, setDeliveryAddress] = useState(
    'House 42, Near Gayatri Mandir, E-5 Arera Colony, Bhopal'
  );

  // Active Tab
  const [activeTab, setActiveTab] = useState<'catalog' | 'orders'>('catalog');

  // Filter medicines
  const filteredMedicines = medicines.filter((med) => {
    const matchesSearch =
      med.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      med.genericName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      med.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || med.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const selectedPharmacy = pharmacies.find((p) => p.id === selectedPharmacyId) || pharmacies[0];

  // Helper to check stock in selected pharmacy
  const getStockInfo = (medId: string) => {
    const item = inventory.find(
      (inv) => inv.pharmacyId === selectedPharmacyId && inv.medicineId === medId
    );
    if (!item) return { inStock: true, stockQuantity: 40, lastUpdated: '1 hour ago' };
    return item;
  };

  // Add to cart
  const addToCart = (med: Medicine) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.medicine.id === med.id);
      if (existing) {
        return prev.map((item) =>
          item.medicine.id === med.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { medicine: med, quantity: 1 }];
    });
  };

  const updateCartQuantity = (medId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.medicine.id === medId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const removeFromCart = (medId: string) => {
    setCart((prev) => prev.filter((item) => item.medicine.id !== medId));
  };

  // Check if any cart item requires prescription
  const cartRequiresPrescription = cart.some((item) => item.medicine.requiresPrescription);

  const subtotal = cart.reduce((sum, item) => sum + item.medicine.unitPrice * item.quantity, 0);
  const deliveryFee = deliveryType === 'home_delivery' ? 30 : 0;
  const totalAmount = subtotal + deliveryFee;

  // Handle Checkout submission
  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();

    if (cart.length === 0) return;

    if (cartRequiresPrescription && !attachedPrescriptionId) {
      alert('Prescription Required: Please attach a verified prescription from your vault.');
      return;
    }

    createMedicineOrder({
      patientId: currentUser.id,
      patientName: currentUser.name,
      patientPhone: currentUser.phone,
      deliveryAddress: deliveryType === 'home_delivery' ? deliveryAddress : `Store Pickup: ${selectedPharmacy.name}`,
      deliveryType,
      pharmacyId: selectedPharmacy.id,
      pharmacyName: selectedPharmacy.name,
      prescriptionId: cartRequiresPrescription ? attachedPrescriptionId : undefined,
      prescriptionRequired: cartRequiresPrescription,
      items: cart.map((item) => ({
        medicineId: item.medicine.id,
        medicineName: item.medicine.name,
        genericName: item.medicine.genericName,
        quantity: item.quantity,
        unitPrice: item.medicine.unitPrice,
        dosage: item.medicine.dosageInstructions
      })),
      subtotal,
      deliveryFee,
      totalAmount
    });

    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 }
    });

    setCart([]);
    setIsCheckoutOpen(false);
    setActiveTab('orders');
  };

  const userOrders = orders.filter(
    (o) => currentUser.role === 'admin' || o.patientId === currentUser.id
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-semibold mb-1">
            <Pill className="w-3.5 h-3.5" />
            <span>Module 5 • Medicine Availability & Order Fulfillment</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Medicine Search & Local Pharmacy Stock
          </h1>
          <p className="text-sm text-slate-600">
            Check real-time stock availability in Bhopal & rural dispensaries. Enforces regulatory prescription verification.
          </p>
        </div>

        {/* View Switcher: Catalog vs My Orders */}
        <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl self-start md:self-auto">
          <button
            onClick={() => setActiveTab('catalog')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'catalog'
                ? 'bg-white text-teal-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Medicine Catalog & Pharmacies
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'orders'
                ? 'bg-white text-teal-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Clock className="w-3.5 h-3.5 text-teal-600" />
            Track Orders ({userOrders.length})
          </button>
        </div>
      </div>

      {/* Prescription Attached Banner if triggered from Vault */}
      {prefilledPrescription && (
        <div className="bg-teal-50 border border-teal-200 rounded-2xl p-4 flex items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0" />
            <div>
              <span className="font-bold text-teal-950">
                Prescription #{prefilledPrescription.prescriptionNumber} Linked:
              </span>{' '}
              <span className="text-teal-800">
                Issued by {prefilledPrescription.doctorName}. Eligible medicines pre-filtered below.
              </span>
            </div>
          </div>
          <span className="bg-teal-700 text-white font-bold px-2.5 py-1 rounded-lg text-[10px] shrink-0">
            Prescription Check Satisfied
          </span>
        </div>
      )}

      {activeTab === 'catalog' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Medicine Catalog & Pharmacy Selector (8 Cols) */}
          <div className="lg:col-span-8 space-y-6">
            {/* Pharmacy Location Selector Card */}
            <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800 uppercase tracking-wide flex items-center gap-1.5">
                  <Store className="w-4 h-4 text-teal-700" />
                  Select Fulfilling Pharmacy
                </span>
                <span className="text-[11px] text-slate-400">Showing stock for selected store</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {pharmacies.slice(0, 3).map((pharm) => {
                  const isSelected = selectedPharmacyId === pharm.id;
                  return (
                    <button
                      key={pharm.id}
                      onClick={() => setSelectedPharmacyId(pharm.id)}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        isSelected
                          ? 'border-teal-700 bg-teal-50/80 ring-1 ring-teal-700'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-slate-900 truncate">{pharm.name}</span>
                        {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-teal-700 shrink-0" />}
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5 truncate">{pharm.area}</p>
                      <div className="flex items-center justify-between text-[10px] text-slate-400 mt-2">
                        <span>~{pharm.distanceKm} km</span>
                        <span className="text-teal-700 font-semibold">{pharm.lastStockUpdate}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Search and Category Filter */}
            <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder="Search by brand name (e.g. Dolo 650, Augmentin) or generic chemical (Paracetamol, Amoxicillin)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs focus:border-teal-600 outline-none"
                />
              </div>

              {/* Category Pills */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
                {['all', 'Antibiotic', 'Antipyretic', 'Respiratory', 'Maternal Care', 'Emergency', 'Antidiabetic'].map(
                  (cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-1.5 rounded-full font-medium border shrink-0 transition-colors ${
                        selectedCategory === cat
                          ? 'bg-teal-700 text-white border-teal-700 shadow-xs'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {cat === 'all' ? 'All Medicines' : cat}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Medicines List */}
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>Showing {filteredMedicines.length} medicines in catalog</span>
                <span>Fulfiller: <strong>{selectedPharmacy.name}</strong></span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredMedicines.map((med) => {
                  const stock = getStockInfo(med.id);
                  const inCart = cart.find((i) => i.medicine.id === med.id);

                  return (
                    <div
                      key={med.id}
                      className="bg-white rounded-2xl border border-slate-200 hover:border-teal-500 p-5 shadow-xs flex flex-col justify-between space-y-3 transition-all"
                    >
                      <div>
                        {/* Header: Name & Rx Requirement Badge */}
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h4 className="font-bold text-sm text-slate-900">{med.name}</h4>
                            <p className="text-xs text-teal-800 font-medium">{med.genericName}</p>
                          </div>
                          <div>
                            {med.requiresPrescription ? (
                              <span className="text-[10px] font-bold bg-amber-100 text-amber-900 px-2 py-0.5 rounded-md border border-amber-300 flex items-center gap-1">
                                <AlertTriangle className="w-3 h-3 text-amber-600" />
                                Rx Required
                              </span>
                            ) : (
                              <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-md border border-emerald-200">
                                OTC
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Description & Dosage */}
                        <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                          {med.description}
                        </p>

                        <div className="mt-3 p-2 rounded-lg bg-slate-50 border border-slate-100 text-[11px] text-slate-500">
                          <span className="font-semibold text-slate-700">Standard Dosage:</span>{' '}
                          {med.dosageInstructions}
                        </div>

                        {/* Stock status in selected pharmacy */}
                        <div className="mt-3 flex items-center justify-between text-xs">
                          <div className="flex items-center gap-1.5">
                            <span
                              className={`w-2 h-2 rounded-full ${
                                stock.inStock ? 'bg-emerald-500' : 'bg-rose-500'
                              }`}
                            />
                            <span className="font-medium text-slate-700">
                              {stock.inStock
                                ? `In Stock (${stock.stockQuantity} available)`
                                : 'Out of Stock'}
                            </span>
                          </div>
                          <span className="text-[10px] text-slate-400">Updated {stock.lastUpdated}</span>
                        </div>
                      </div>

                      {/* Footer: Price & Add to Cart button */}
                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                        <div>
                          <div className="text-[10px] text-slate-400 uppercase font-bold">MRP Price</div>
                          <div className="text-base font-extrabold text-slate-900">₹{med.unitPrice.toFixed(2)}</div>
                        </div>

                        {inCart ? (
                          <div className="flex items-center gap-2 bg-teal-50 border border-teal-200 rounded-xl p-1">
                            <button
                              onClick={() => updateCartQuantity(med.id, -1)}
                              className="w-7 h-7 rounded-lg bg-white text-slate-700 flex items-center justify-center font-bold hover:bg-slate-100"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="font-bold text-xs text-teal-900 px-1">
                              {inCart.quantity}
                            </span>
                            <button
                              onClick={() => updateCartQuantity(med.id, 1)}
                              className="w-7 h-7 rounded-lg bg-white text-slate-700 flex items-center justify-center font-bold hover:bg-slate-100"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => addToCart(med)}
                            disabled={!stock.inStock}
                            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                              stock.inStock
                                ? 'bg-teal-700 hover:bg-teal-800 text-white shadow-xs'
                                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                            }`}
                          >
                            <ShoppingCart className="w-3.5 h-3.5" />
                            Add to Cart
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Cart & Prescription Check (4 Cols) */}
          <div className="lg:col-span-4 sticky top-24 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-md space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5 text-teal-700" />
                  <h3 className="font-bold text-base text-slate-900">Your Order Request</h3>
                </div>
                <span className="text-xs font-bold bg-teal-100 text-teal-900 px-2.5 py-0.5 rounded-full">
                  {cart.reduce((s, i) => s + i.quantity, 0)} items
                </span>
              </div>

              {/* Cart Items List */}
              {cart.length === 0 ? (
                <div className="py-8 text-center text-xs text-slate-400 space-y-1">
                  <p>Your medicine cart is empty.</p>
                  <p className="text-[11px]">Select items from the catalog to prepare order.</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                  {cart.map((item) => (
                    <div
                      key={item.medicine.id}
                      className="flex items-start justify-between gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="font-bold text-slate-900 truncate">
                          {item.medicine.name}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          ₹{item.medicine.unitPrice.toFixed(2)} × {item.quantity}
                        </div>
                        {item.medicine.requiresPrescription && (
                          <span className="text-[9px] font-bold text-amber-700 bg-amber-100/80 px-1.5 py-0.2 rounded mt-1 inline-block">
                            Rx Required
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900">
                          ₹{(item.medicine.unitPrice * item.quantity).toFixed(2)}
                        </span>
                        <button
                          onClick={() => removeFromCart(item.medicine.id)}
                          className="text-slate-400 hover:text-rose-600 p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Prescription Enforcement Box */}
              {cartRequiresPrescription && (
                <div className="p-4 rounded-xl bg-amber-50 border border-amber-300 space-y-2 text-xs">
                  <div className="flex items-center gap-1.5 font-bold text-amber-950">
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                    <span>Prescription Verification Required</span>
                  </div>
                  <p className="text-[11px] text-amber-800 leading-relaxed">
                    Cart contains Schedule H antibiotics/prescription medicines. Please attach a verified prescription from your vault:
                  </p>

                  <select
                    value={attachedPrescriptionId}
                    onChange={(e) => setAttachedPrescriptionId(e.target.value)}
                    className="w-full p-2 rounded-lg border border-amber-300 text-xs bg-white text-slate-800 font-medium focus:outline-none"
                  >
                    {prescriptions.map((rx) => (
                      <option key={rx.id} value={rx.id}>
                        {rx.prescriptionNumber} ({rx.doctorName} - {rx.date})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Pricing breakdown */}
              {cart.length > 0 && (
                <div className="space-y-2 pt-3 border-t border-slate-100 text-xs">
                  <div className="flex justify-between text-slate-500">
                    <span>Medicines Subtotal:</span>
                    <span className="font-medium text-slate-800">₹{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>Delivery Option:</span>
                    <span className="font-medium text-slate-800">
                      {deliveryType === 'home_delivery' ? 'Home Delivery (₹30)' : 'Store Pickup (Free)'}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm font-extrabold text-slate-900 pt-2 border-t border-slate-100">
                    <span>Estimated Total:</span>
                    <span className="text-teal-800">₹{totalAmount.toFixed(2)}</span>
                  </div>

                  <button
                    onClick={() => setIsCheckoutOpen(true)}
                    className="w-full mt-3 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-all"
                  >
                    Proceed to Order Confirmation
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* Orders Tracking View */
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900">
            Active & Past Medicine Orders ({userOrders.length})
          </h2>

          {userOrders.length === 0 ? (
            <p className="text-xs text-slate-500 py-8 text-center bg-white rounded-2xl border border-slate-200">
              No orders placed yet.
            </p>
          ) : (
            <div className="space-y-4">
              {userOrders.map((ord) => {
                let badgeColor = 'bg-teal-100 text-teal-800 border-teal-300';
                if (ord.status === 'submitted') badgeColor = 'bg-amber-100 text-amber-800 border-amber-300';
                if (ord.status === 'preparing') badgeColor = 'bg-blue-100 text-blue-800 border-blue-300';
                if (ord.status === 'ready_for_pickup') badgeColor = 'bg-emerald-100 text-emerald-800 border-emerald-300';

                return (
                  <div
                    key={ord.id}
                    className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-100 gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-slate-900">
                            {ord.orderNumber}
                          </span>
                          <span
                            className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${badgeColor}`}
                          >
                            {ord.status.replace(/_/g, ' ')}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-1">Placed on: {ord.createdAt}</p>
                      </div>

                      <div className="text-right">
                        <div className="text-sm font-extrabold text-slate-900">
                          Total: ₹{ord.totalAmount.toFixed(2)}
                        </div>
                        <span className="text-[11px] text-teal-700 font-semibold">{ord.pharmacyName}</span>
                      </div>
                    </div>

                    {/* Items table */}
                    <div className="space-y-2">
                      <span className="text-[10px] font-bold uppercase text-slate-400">Order Items:</span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                        {ord.items.map((it, idx) => (
                          <div
                            key={idx}
                            className="p-2 rounded-lg bg-slate-50 border border-slate-100 text-xs flex justify-between"
                          >
                            <span className="font-bold text-slate-800">
                              {it.quantity}x {it.medicineName}
                            </span>
                            <span className="text-slate-500">₹{(it.unitPrice * it.quantity).toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Pharmacy Notes */}
                    {ord.pharmacyNotes && (
                      <div className="p-3 rounded-xl bg-teal-50/70 border border-teal-200 text-xs text-teal-950">
                        <span className="font-bold block mb-0.5">Pharmacist Verification Note:</span>
                        {ord.pharmacyNotes}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Checkout Modal */}
      {isCheckoutOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-lg w-full overflow-hidden flex flex-col max-h-[90vh]">
            <div className="bg-teal-900 text-white p-5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Truck className="w-5 h-5 text-teal-300" />
                <h3 className="font-bold text-base">Confirm Medicine Order Request</h3>
              </div>
              <button
                onClick={() => setIsCheckoutOpen(false)}
                className="text-teal-200 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handlePlaceOrder} className="p-6 overflow-y-auto space-y-4 text-xs">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Fulfillment Method
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setDeliveryType('home_delivery')}
                    className={`p-3 rounded-xl border text-center transition-all ${
                      deliveryType === 'home_delivery'
                        ? 'border-teal-700 bg-teal-50/80 text-teal-900 font-bold ring-1 ring-teal-700'
                        : 'border-slate-200 bg-white text-slate-600'
                    }`}
                  >
                    Home Delivery (+₹30)
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryType('pickup')}
                    className={`p-3 rounded-xl border text-center transition-all ${
                      deliveryType === 'pickup'
                        ? 'border-teal-700 bg-teal-50/80 text-teal-900 font-bold ring-1 ring-teal-700'
                        : 'border-slate-200 bg-white text-slate-600'
                    }`}
                  >
                    Pharmacy Pickup (Free)
                  </button>
                </div>
              </div>

              {deliveryType === 'home_delivery' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Delivery Address
                  </label>
                  <textarea
                    rows={2}
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:border-teal-600 outline-none"
                    required
                  />
                </div>
              )}

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                <div className="flex justify-between font-bold text-slate-900">
                  <span>Total Amount Payable:</span>
                  <span className="text-teal-800 text-sm">₹{totalAmount.toFixed(2)}</span>
                </div>
                <div className="text-[11px] text-slate-500">
                  Payment Mode: Pay upon Pickup or Delivery (Cash / UPI on arrival).
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Submit Order to {selectedPharmacy.name}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
