import React from "react";

function formatDate(t) {
  const d = new Date(t);
  return d.toLocaleString();
}

export default function Orders({ orders = [], inventory = [] }) {
  const totalRevenue = orders.reduce(
    (sum, o) => sum + Number(o.total || 0),
    0
  );

  const totalProfit = orders.reduce((sum, o) => {
    const orderProfit = (o.items || []).reduce((s, it) => {
      const inv = inventory.find((i) => i.id === it.id);
      const cost = Number(inv?.cost || 0);
      const selling = Number(it.price ?? inv?.price ?? 0);
      const qty = Number(it.qty || 0);
      return s + (selling - cost) * qty;
    }, 0);
    return sum + orderProfit;
  }, 0);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Order History</h2>
        <div className="flex items-center space-x-4">
          <div className="pill">
            Revenue: ₹{totalRevenue.toFixed(2)}
          </div>
          <div className="pill">
            Profit: ₹{totalProfit.toFixed(2)}
          </div>
        </div>
      </div>

      {/* Empty State */}
      {orders.length === 0 && (
        <div className="card">No orders yet.</div>
      )}

      {/* Orders */}
      <div className="grid gap-3">
        {orders.map((o) => (
          <div key={o.id} className="card">
            <div className="flex justify-between items-start">
              <div>
                <div className="font-medium">Order #{o.id}</div>
                <div className="muted">{formatDate(o.date)}</div>
              </div>

              <div className="text-right">
                <div className="font-semibold">
                  ₹{Number(o.total || 0).toFixed(2)}
                </div>
                <div className="muted">
                  {(o.paymentType || "").toUpperCase()}
                  {o.paymentType === "cash" && o.change != null
                    ? ` · Change ₹${Number(o.change).toFixed(2)}`
                    : ""}
                </div>
              </div>
            </div>

            {/* Items */}
            <div className="mt-3 space-y-1">
              {(o.items || []).map((it, i) => {
                const inv = inventory.find((x) => x.id === it.id);
                const cost = Number(inv?.cost || 0);
                const selling = Number(it.price ?? inv?.price ?? 0);
                const qty = Number(it.qty || 0);
                const itemProfit = (selling - cost) * qty;

                return (
                  <div
                    key={i}
                    className="flex justify-between text-sm muted"
                  >
                    <div>
                      {it.name} x {qty}
                    </div>
                    <div>
                      ₹{(selling * qty).toFixed(2)}{" "}
                      <span className="muted">
                        (profit ₹{itemProfit.toFixed(2)})
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}