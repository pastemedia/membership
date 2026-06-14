import React, { useState } from "react";
import { DatabaseService } from "../../services/database";

const InvoiceForm: React.FC<{ onInvoiceAdded: () => void }> = ({ onInvoiceAdded }) => {
  const [invoiceNumber, setInvoiceNumber] = useState("");
  const [memberName, setMemberName] = useState("");
  const [totalAmount, setTotalAmount] = useState<number>(0);
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!invoiceNumber || !memberName || totalAmount <= 0) return;

    try {
      await DatabaseService.addInvoice({
        invoice_number: invoiceNumber,
        member_name: memberName,
        total_amount: totalAmount,
        due_amount: totalAmount,
        date: date,
      });

      setInvoiceNumber("");
      setMemberName("");
      setTotalAmount(0);
      onInvoiceAdded();
    } catch (e) {
      console.error("Failed to add invoice", e);
      alert("Failed to create invoice. Make sure invoice number is unique.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md mb-8 border border-gray-200">
      <h2 className="text-xl font-bold mb-4">Create Invoice</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Invoice Number</label>
          <input
            type="text"
            value={invoiceNumber}
            onChange={(e) => setInvoiceNumber(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Member Name</label>
          <input
            type="text"
            value={memberName}
            onChange={(e) => setMemberName(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Total Amount</label>
          <input
            type="number"
            value={totalAmount}
            onChange={(e) => setTotalAmount(Number(e.target.value))}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
            required
          />
        </div>
      </div>
      <button
        type="submit"
        className="mt-6 w-full bg-green-600 text-white font-bold py-2 px-4 rounded-md hover:bg-green-700 transition duration-300"
      >
        Create Invoice
      </button>
    </form>
  );
};

export default InvoiceForm;
