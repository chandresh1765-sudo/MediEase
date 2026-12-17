import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { MedicineOrder } from '../../types';
import {
  Store,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Pill,
  FileText,
  AlertTriangle,
  Truck,
  RotateCcw,
  Check,
  Building2,
  Phone
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const PharmacyDashboard: React.FC = () => {
  const {
    pharmacies,
    medicines,
    inventory,
    orders,
    prescriptions,
    updateOrderStatus,
    updateMedicineStock,
    showToast
  } = useApp();

  const pharmacy = pharmacies.find((p) => p.id === 'pharm-1') || pharmacies[0];

  // Orders for this pharmacy
  const pharmOrders = orders.filter((o) => o.pharmacyId === pharmacy.id);

  const [activeTab, setActiveTab] = useState<'orders' | 'inventory'>('orders');

  const handleStatusChange = (orderId: string, newStatus: MedicineOrder['status']) => {
    let note = '';
    if (newStatus === 'verified_by_pharmacy') note = 'Prescription verified against state doctor registry. Approved for packaging.';
    if (newStatus === 'preparing') note = 'Medicines packed with batch codes verified.';
    if (newStatus === 'ready_for_pickup') note = 'Order bagged and ready for patient pickup / courier dispatch.';
    if (newStatus === 'completed') note = 'Dispensed successfully to patient.';

    updateOrderStatus(orderId, newStatus, note);
    if (newStatus === 'ready_for_pickup' || newStatus === 'completed') {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 }
      });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Pharmacy Header Banner */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-teal-600/30 text-teal-400 flex items-center justify-center border-2 border-teal-400 shrink-0">
            <Store className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase tracking-wider font-semibold bg-teal-600/70 text-teal-100 px-2.5 py-0.5 rounded-full border border-teal-400/30">
                Licensed Retail Chemist
              </span>
              <span className="text-xs font-bold text-teal-400 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> FDA Madhya Pradesh Verified
              </span>
            </div>
            <h1 className="text-2xl font-black">{pharmacy.name}</h1>
            <p className="text-xs text-slate-300 font-medium">
              Owner: {pharmacy.ownerName} • License #{pharmacy.licenseNumber}
            </p>
            <p className="text-[11px] text-slate-400">
              Address: {pharmacy.address}, {pharmacy.city} • Helpline: {pharmacy.phone}
            </p>
          </div>
        </div>

        {/* View Switcher: Orders vs Inventory */}
        <div className="flex items-center gap-2 bg-slate-800 p-1.5 rounded-2xl border border-slate-700 self-start md:self-auto">
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'orders'
                ? 'bg-teal-600 text-white shadow-xs'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            Incoming Orders ({pharmOrders.length})
          </button>
          <button
            onClick={() => setActiveTab('inventory')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'inventory'
                ? 'bg-teal-600 text-white shadow-xs'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Pill className="w-3.5 h-3.5" />
            Stock Manager
          </button>
        </div>
      </div>

      {activeTab === 'orders' ? (
        /* Orders Fulfillment Queue */
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">
              Incoming Prescription Orders & Fulfillment Queue
            </h2>
            <span className="text-xs text-slate-500">
              Review attached doctor prescriptions before changing status.
            </span>
          </div>

          {pharmOrders.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-xs text-slate-500">
              No orders received yet. Active medicine orders with verified doctor prescriptions will appear here.
            </div>
          ) : (
            <div className="space-y-4">
              {pharmOrders.map((ord) => {
                const attachedRx = prescriptions.find((p) => p.id === ord.prescriptionId);

                return (
                  <div
                    key={ord.id}
                    className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4"
                  >
                    {/* Order Top Summary */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-100 gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-slate-900">
                            {ord.orderNumber}
                          </span>
                          <span className="text-[10px] font-bold uppercase tracking-wider bg-teal-100 text-teal-800 px-2 py-0.5 rounded-full">
                            Status: {ord.status.replace(/_/g, ' ')}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-1">
                          Patient: <strong>{ord.patientName}</strong> ({ord.patientPhone}) • Created: {ord.createdAt}
                        </p>
                      </div>

                      <div className="text-right">
                        <div className="text-base font-extrabold text-teal-900">
                          Total: ₹{ord.totalAmount.toFixed(2)}
                        </div>
                        <span className="text-[11px] text-slate-500 capitalize">
                          {ord.deliveryType.replace('_', ' ')}: {ord.deliveryAddress}
                        </span>
                      </div>
                    </div>

                    {/* Attached Prescription Details */}
                    {ord.prescriptionRequired && (
                      <div className="p-3 rounded-xl bg-teal-50/70 border border-teal-200 text-xs text-teal-950 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <ShieldCheck className="w-5 h-5 text-teal-700 shrink-0" />
                          <div>
                            <span className="font-bold">
                              Attached Prescription #{attachedRx?.prescriptionNumber || ord.prescriptionId}
                            </span>
                            <span className="block text-[11px] text-teal-800">
                              Issued by: {attachedRx?.doctorName || 'Dr. Rajesh Verma'} (Reg: {attachedRx?.doctorRegistrationNumber || 'MPMC/2010/88341'})
                            </span>
                          </div>
                        </div>
                        <span className="text-[10px] font-bold uppercase bg-teal-200 text-teal-900 px-2 py-0.5 rounded">
                          Prescription Verified
                        </span>
                      </div>
                    )}

                    {/* Items requested */}
                    <div className="space-y-1.5">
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

                    {/* Status Update Action Progression Buttons */}
                    <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                      <div className="text-xs text-slate-500">
                        Current Step: <strong className="text-teal-800 uppercase">{ord.status.replace(/_/g, ' ')}</strong>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {ord.status === 'submitted' && (
                          <button
                            onClick={() => handleStatusChange(ord.id, 'verified_by_pharmacy')}
                            className="px-4 py-2 bg-teal-700 hover:bg-teal-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Verify Prescription & Accept
                          </button>
                        )}

                        {(ord.status === 'submitted' || ord.status === 'verified_by_pharmacy') && (
                          <button
                            onClick={() => handleStatusChange(ord.id, 'preparing')}
                            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs"
                          >
                            <Clock className="w-3.5 h-3.5" />
                            Mark Preparing / Packing
                          </button>
                        )}

                        {ord.status === 'preparing' && (
                          <button
                            onClick={() => handleStatusChange(ord.id, 'ready_for_pickup')}
                            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Mark Ready for Pickup / Dispatch
                          </button>
                        )}

                        {ord.status === 'ready_for_pickup' && (
                          <button
                            onClick={() => handleStatusChange(ord.id, 'completed')}
                            className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs"
                          >
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            Mark Order Dispensed & Completed
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        /* Inventory Management */
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Live Medicine Stock & Inventory Controller
              </h2>
              <p className="text-xs text-slate-500">
                Update reported stock quantity and toggle availability for local patients.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto shadow-xs">
            <table className="w-full min-w-[640px] text-left text-xs">
              <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
                <tr>
                  <th className="p-3.5">Medicine Name</th>
                  <th className="p-3.5">Category</th>
                  <th className="p-3.5">Unit Price</th>
                  <th className="p-3.5">Reported Stock Qty</th>
                  <th className="p-3.5">Status</th>
                  <th className="p-3.5 text-right">Quick Stock Toggle</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {medicines.map((med) => {
                  const inv = inventory.find(
                    (i) => i.pharmacyId === pharmacy.id && i.medicineId === med.id
                  ) || { inStock: true, stockQuantity: 50 };

                  return (
                    <tr key={med.id} className="hover:bg-slate-50">
                      <td className="p-3.5">
                        <div className="font-bold text-slate-900">{med.name}</div>
                        <div className="text-[10px] text-slate-500">{med.genericName}</div>
                      </td>
                      <td className="p-3.5 text-slate-600">{med.category}</td>
                      <td className="p-3.5 font-bold text-slate-900">₹{med.unitPrice.toFixed(2)}</td>
                      <td className="p-3.5 font-mono font-bold text-teal-800">
                        {inv.stockQuantity} units
                      </td>
                      <td className="p-3.5">
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            inv.inStock
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {inv.inStock ? 'In Stock' : 'Out of Stock'}
                        </span>
                      </td>
                      <td className="p-3.5 text-right">
                        <button
                          onClick={() =>
                            updateMedicineStock(
                              pharmacy.id,
                              med.id,
                              !inv.inStock,
                              !inv.inStock ? 50 : 0
                            )
                          }
                          className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                            inv.inStock
                              ? 'bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200'
                              : 'bg-teal-50 text-teal-800 hover:bg-teal-100 border border-teal-200'
                          }`}
                        >
                          {inv.inStock ? 'Mark Out of Stock' : 'Mark In Stock (50)'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
