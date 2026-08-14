import { getCustomers } from '@/services/customerService';

export default async function CustomersPage() {
  const typedCustomers = await getCustomers();

  return (
    <div className="p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        <header className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">ฐานข้อมูลลูกค้า</h1>
            <p className="text-gray-500 mt-2">จัดการรายชื่อและข้อมูลติดต่อลูกค้าของคุณ</p>
          </div>
          {/* ปุ่มสำหรับอนาคต เผื่อทำฟีเจอร์เพิ่มลูกค้าใหม่ */}
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
            + เพิ่มลูกค้าใหม่
          </button>
        </header>

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="p-0 overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr className="bg-gray-50 text-gray-600 text-sm border-b">
                  <th className="p-4 font-medium">ชื่อ - นามสกุล</th>
                  <th className="p-4 font-medium">อีเมล</th>
                  <th className="p-4 font-medium">เบอร์โทรศัพท์</th>
                  <th className="p-4 font-medium">ระดับลูกค้า</th>
                </tr>
              </thead>
              <tbody>
                {typedCustomers?.map((customer) => (
                  <tr key={customer.id} className="border-b last:border-0 hover:bg-gray-50">
                    <td className="p-4 font-medium text-gray-900">
                      {customer.first_name} {customer.last_name}
                    </td>
                    <td className="p-4 text-gray-500">{customer.email || '-'}</td>
                    <td className="p-4 text-gray-500">{customer.phone || '-'}</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        customer.customer_grade === 'VIP' ? 'bg-purple-100 text-purple-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                        {customer.customer_grade}
                      </span>
                    </td>
                  </tr>
                ))}

                {typedCustomers?.length === 0 && (
                  <tr>
                    <td colSpan={4} className="p-8 text-center text-gray-500">
                      ยังไม่มีข้อมูลลูกค้าในระบบ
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