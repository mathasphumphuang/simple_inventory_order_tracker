import { getDashboardSummary } from '@/services/dashboardService';

export default async function Dashboard() {
  // ดึงข้อมูลผ่าน Service
  const { products, orders } = await getDashboardSummary();

  const lowStockProducts = products.filter(p => p.stock_quantity <= p.low_stock_threshold);
  const pendingOrders = orders.filter(o => o.status === 'Pending');
  const totalSales = orders.reduce((sum, order) => sum + order.total_amount, 0);

  return (
    <div className="p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        <header>
          <h1 className="text-3xl font-bold text-gray-900">Inventory Dashboard</h1>
          <p className="text-gray-500 mt-2">ระบบจัดการสต็อกและติดตามออเดอร์ (Internal Tool MVP)</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h3 className="text-gray-500 text-sm font-medium">ยอดขายรวม</h3>
            <p className="text-3xl font-bold text-green-600 mt-2">฿{totalSales.toLocaleString()}</p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h3 className="text-gray-500 text-sm font-medium">ออเดอร์รอจัดส่ง (Pending)</h3>
            <p className="text-3xl font-bold text-blue-600 mt-2">{pendingOrders.length} รายการ</p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h3 className="text-gray-500 text-sm font-medium">สินค้าใกล้หมดสต็อก</h3>
            <p className="text-3xl font-bold text-red-600 mt-2">{lowStockProducts.length} รายการ</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-200 bg-red-50">
              <h2 className="text-lg font-bold text-red-800">สินค้าที่ต้องเติมสต็อก</h2>
            </div>
            <div className="p-0">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 text-gray-600 text-sm border-b">
                    <th className="p-4 font-medium">ชื่อสินค้า</th>
                    <th className="p-4 font-medium">SKU</th>
                    <th className="p-4 font-medium">คงเหลือ</th>
                  </tr>
                </thead>
                <tbody>
                  {lowStockProducts.map((product) => (
                    <tr key={product.id} className="border-b last:border-0 hover:bg-gray-50">
                      <td className="p-4 font-medium text-gray-900">{product.name}</td>
                      <td className="p-4 text-gray-500">{product.sku}</td>
                      <td className="p-4 text-red-600 font-bold">{product.stock_quantity}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-200 bg-blue-50">
              <h2 className="text-lg font-bold text-blue-800">ออเดอร์ล่าสุด</h2>
            </div>
            <div className="p-0">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 text-gray-600 text-sm border-b">
                    <th className="p-4 font-medium">ลูกค้า</th>
                    <th className="p-4 font-medium">ยอดรวม</th>
                    <th className="p-4 font-medium">สถานะ</th>
                  </tr>
                </thead>
                <tbody>
                  {orders?.map((order) => (
                    <tr key={order.id} className="border-b last:border-0 hover:bg-gray-50">
                      <td className="p-4 font-medium text-gray-900">{order.customer_name}</td>
                      <td className="p-4 text-gray-500">฿{order.total_amount.toLocaleString()}</td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          order.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}