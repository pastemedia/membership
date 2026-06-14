import React from "react";
import { Payment } from "../../types";
import { jsPDF } from "jspdf";

interface PaymentListProps {
  payments: Payment[];
}

const PaymentList: React.FC<PaymentListProps> = ({ payments }) => {
  const generateReceipt = (payment: Payment) => {
    const doc = new jsPDF();
    doc.setFontSize(20);
    doc.text("Payment Receipt", 105, 20, { align: "center" });

    doc.setFontSize(12);
    doc.text(`Member: ${payment.member_name}`, 20, 40);
    doc.text(`Invoice Number: ${payment.invoice_number}`, 20, 50);
    doc.text(`Amount Paid: ${payment.amount.toFixed(2)}`, 20, 60);
    doc.text(`Date: ${payment.payment_date}`, 20, 70);
    doc.text(`Mode: ${payment.payment_mode}`, 20, 80);

    doc.text("Thank you for your payment!", 105, 100, { align: "center" });

    doc.save(`receipt_${payment.invoice_number}_${payment.payment_date}.pdf`);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">Payment History</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Member</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Invoice #</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Mode</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Receipt</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {payments.map((p) => (
              <tr key={p.id}>
                <td className="px-6 py-4 whitespace-nowrap">{p.member_name}</td>
                <td className="px-6 py-4 whitespace-nowrap">{p.invoice_number}</td>
                <td className="px-6 py-4 whitespace-nowrap">{p.amount.toFixed(2)}</td>
                <td className="px-6 py-4 whitespace-nowrap">{p.payment_date}</td>
                <td className="px-6 py-4 whitespace-nowrap">{p.payment_mode}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <button
                    onClick={() => generateReceipt(p)}
                    className="text-blue-600 hover:text-blue-900 font-medium"
                  >
                    Download PDF
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PaymentList;
