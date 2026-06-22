const CartSidebar = ({ items, isOpen, onClose, onRemove, onClear }) => {
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const deliveryFee = total > 30 ? 0 : 2.99;

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed right-0 top-0 h-full w-full max-w-md bg-[#111] border-l border-white/10 z-50 flex flex-col transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <div>
            <h2 className="text-white font-bold text-xl font-['Poppins']">Your Cart 🛒</h2>
            <p className="text-gray-400 text-sm">{items.length} item{items.length !== 1 ? 's' : ''}</p>
          </div>
          <div className="flex items-center gap-2">
            {items.length > 0 && (
              <button
                onClick={onClear}
                className="text-red-400 hover:text-red-300 text-xs font-semibold glass px-3 py-1.5 rounded-full transition-all"
              >
                Clear All
              </button>
            )}
            <button
              onClick={onClose}
              className="w-9 h-9 glass rounded-full flex items-center justify-center text-gray-400 hover:text-white transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <div className="text-7xl">🛒</div>
              <div>
                <p className="text-white font-semibold text-lg">Your cart is empty</p>
                <p className="text-gray-400 text-sm mt-1">Add some delicious food to get started!</p>
              </div>
              <button
                onClick={onClose}
                className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-2xl font-semibold transition-all hover:shadow-lg hover:shadow-orange-500/30"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="glass rounded-2xl p-4 flex gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded-xl object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-white font-semibold text-sm truncate">{item.name}</p>
                      <p className="text-gray-500 text-xs">{item.restaurant}</p>
                    </div>
                    <button
                      onClick={() => onRemove(item.id)}
                      className="text-gray-600 hover:text-red-400 transition-colors ml-2 shrink-0"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-1">
                      <span className="text-xs text-gray-400">Qty: </span>
                      <span className="text-white text-xs font-semibold">{item.qty}</span>
                    </div>
                    <span className="text-orange-400 font-bold text-sm">
                      ${(item.price * item.qty).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 border-t border-white/10 space-y-4">
            {/* Price breakdown */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-gray-400">
                <span>Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-400">
                <span>Delivery Fee</span>
                <span className={deliveryFee === 0 ? 'text-green-400' : ''}>{deliveryFee === 0 ? 'FREE' : `$${deliveryFee.toFixed(2)}`}</span>
              </div>
              {deliveryFee > 0 && (
                <p className="text-xs text-gray-600">Add ${(30 - total).toFixed(2)} more for free delivery</p>
              )}
              <div className="flex justify-between text-white font-bold text-lg pt-2 border-t border-white/10">
                <span>Total</span>
                <span className="gradient-text">${(total + deliveryFee).toFixed(2)}</span>
              </div>
            </div>

            <button className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white py-4 rounded-2xl font-bold text-base transition-all hover:shadow-lg hover:shadow-orange-500/30 hover:-translate-y-0.5">
              Checkout 🚀
            </button>

            <p className="text-center text-gray-600 text-xs">
              🔒 Secure payment • Free cancellation before prep
            </p>
          </div>
        )}
      </div>
    </>
  );
};

export default CartSidebar;
