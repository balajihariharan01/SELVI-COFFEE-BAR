import { forwardRef } from 'react';

const Receipt = forwardRef(({ bill }, ref) => {
  if (!bill) return null;

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div ref={ref} className="receipt-print bg-white p-4 font-mono text-sm max-w-[300px] mx-auto">
      {/* Header */}
      <div className="text-center border-b border-dashed border-gray-400 pb-3 mb-3">
        <h1 className="text-xl font-bold">SELVI COFFEE BAR</h1>
        <p className="text-xs text-gray-600 mt-1">
          Your Favorite Tea & Coffee Destination
        </p>
        <p className="text-xs text-gray-500 mt-1">
          Phone: +91 98765 43210
        </p>
      </div>

      {/* Bill Info */}
      <div className="border-b border-dashed border-gray-400 pb-3 mb-3">
        <div className="flex justify-between text-xs">
          <span>Bill No:</span>
          <span className="font-semibold">{bill.billNumber}</span>
        </div>
        <div className="flex justify-between text-xs mt-1">
          <span>Date:</span>
          <span>{formatDate(bill.createdAt)}</span>
        </div>
        <div className="flex justify-between text-xs mt-1">
          <span>Time:</span>
          <span>{formatTime(bill.createdAt)}</span>
        </div>
        <div className="flex justify-between text-xs mt-1">
          <span>Payment:</span>
          <span className="font-semibold">{bill.paymentMethod}</span>
        </div>
      </div>

      {/* Items Header */}
      <div className="border-b border-gray-300 pb-1 mb-2">
        <div className="flex text-xs font-semibold">
          <span className="flex-1">Item</span>
          <span className="w-12 text-center">Qty</span>
          <span className="w-16 text-right">Amount</span>
        </div>
      </div>

      {/* Items */}
      <div className="border-b border-dashed border-gray-400 pb-3 mb-3">
        {bill.items.map((item, index) => (
          <div key={index} className="flex text-xs py-1">
            <span className="flex-1 truncate pr-2">{item.name}</span>
            <span className="w-12 text-center">{item.quantity}</span>
            <span className="w-16 text-right">
              {formatCurrency(item.total)}
            </span>
          </div>
        ))}
      </div>

      {/* Totals */}
      <div className="space-y-1 mb-3">
        <div className="flex justify-between text-xs">
          <span>Subtotal:</span>
          <span>{formatCurrency(bill.subtotal)}</span>
        </div>
        {bill.discount > 0 && (
          <div className="flex justify-between text-xs text-green-600">
            <span>Discount:</span>
            <span>-{formatCurrency(bill.discount)}</span>
          </div>
        )}
        <div className="flex justify-between font-bold text-base pt-2 border-t border-gray-300">
          <span>TOTAL:</span>
          <span>{formatCurrency(bill.totalAmount)}</span>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center border-t border-dashed border-gray-400 pt-3">
        <p className="text-xs text-gray-600">
          ★ Thank you for your visit! ★
        </p>
        <p className="text-xs text-gray-500 mt-1">
          Please visit again
        </p>
        <div className="mt-3 pt-3 border-t border-gray-200">
          <p className="text-[10px] text-gray-400">
            Generated on {formatDate(new Date())} at {formatTime(new Date())}
          </p>
        </div>
      </div>
    </div>
  );
});

Receipt.displayName = 'Receipt';

export default Receipt;
