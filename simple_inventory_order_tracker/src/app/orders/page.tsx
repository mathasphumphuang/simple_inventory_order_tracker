import { getOrders, updateOrderStatus } from '@/services/orderService';
import { revalidatePath } from 'next/cache';

export default async function OrdersPage() {
  const typedOrders = await getOrders();

  async function updateStatus(formData: FormData) {
    'use server';
    
    const orderId = formData.get('orderId') as string;
    const newStatus = formData.get('newStatus') as string;

    await updateOrderStatus(orderId, newStatus);

    revalidatePath('/orders');
    revalidatePath('/'); 
  }

  return (
    <div className="p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        <header>
          <h1 className="text-3xl font-bold text-gray-900">จัดการออเดอร์ (Manage Orders)</h1>
          <p className="text-gray-500 mt-2">ดูรายละเอียดและอัปเดตสถานะการจัดส่ง</p>
        </header>

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="p-0 overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr className="bg-gray-50 text-gray-600 text-sm border-b">
                  <th className="p-4 font-medium">รหัสออเดอร์ (ย่อ)</th>
                  <th className="p-4 font-medium">ลูกค้า</th>
                  <th className="p-4 font-medium">ยอดรวม</th>
                  <th className="p-4 font-medium">สถานะปัจจุบัน</th>
                  <th className="p-4 font-medium text-right">อัปเดตสถานะ</th>
                </tr>
              </thead>
              <tbody>
                {typedOrders?.map((order) => (
                  <tr key={order.id} className="border-b last:border-0 hover:bg-gray-50">
                    <td className="p-4 text-gray-500 font-mono text-xs">
                      {order.id.split('-')[0]} {/* โชว์แค่ ID ส่วนแรกให้ดูง่าย */}
                    </td>
                    <td className="p-4 font-medium text-gray-900">{order.customer_name}</td>
                    <td className="p-4 text-gray-500">฿{order.total_amount.toLocaleString()}</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        order.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                        order.status === 'Processing' ? 'bg-blue-100 text-blue-800' :
                        order.status === 'Shipped' ? 'bg-green-100 text-green-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="p-4">
                      {/* Form สำหรับเรียกใช้ Server Action */}
                      <form action={updateStatus} className="flex items-center justify-end gap-2">
                        <input type="hidden" name="orderId" value={order.id} />
                        <select 
                          name="newStatus" 
                          defaultValue={order.status}
                          className="border border-gray-300 text-sm rounded-lg p-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-black"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Processing">Processing</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                        <button 
                          type="submit"
                          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                        >
                          บันทึก
                        </button>
                      </form>
                    </td>
                  </tr>
                ))}
                
                {typedOrders?.length === 0 && (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-gray-500">
                      ยังไม่มีรายการออเดอร์ในระบบ
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}