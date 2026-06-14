import React, { useState, useEffect } from "react";
import { DatabaseService } from "../../services/database";
import { Invoice } from "../../types";

const PaymentForm: React.FC<{ onPaymentAdded: () => void }> = ({ onPaymentAdded }) => {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [selectedInvoice, setSelectedInvoice] = useState<string>("");
  const [amount, setAmount] = useState<number>(0);
  const [paymentDate, setPaymentDate] = useState<string>(new Date().toISOString().split("T")[0]);
  const [paymentMode, setPaymentMode] = useState<string>("Cash");
  const [member, setMember] = useState<string>("");
  const [dueAmount, setDueAmount] = useState<number>(0);

  useEffect(() => {
    loadInvoices();
  }, [onPaymentAdded]); // Reload when onPaymentAdded changes or is called

  const loadInvoices = async () => {
    try {
      const data = await DatabaseService.getInvoices();
      setInvoices(data);
    } catch (e) {
      console.error("Failed to load invoices", e);
    }
  };

  const handleInvoiceChange = async (invoiceNumber: string) => {
    setSelectedInvoice(invoiceNumber);
    if (!invoiceNumber) {
      setMember("");
      setDueAmount(0);
      setAmount(0);
      return;
    }
    const invoice = await DatabaseService.getInvoiceByNumber(invoiceNumber);
    if (invoice) {
      setMember(invoice.member_name);
      setDueAmount(invoice.due_amount);
      setAmount(invoice.due_amount);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedInvoice || amount <= 0) return;

    try {
      await DatabaseService.addPayment({
        member_name: member,
        invoice_number: selectedInvoice,
        amount: amount,
        payment_date: paymentDate,
        payment_mode: paymentMode as any,
      });

      // Reset form
      setSelectedInvoice("");
      setAmount(0);
      setMember("");
      setDueAmount(0);
      onPaymentAdded();
    } catch (e) {
      console.error("Failed to add payment", e);
      alert("Failed to record payment. See console for details.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md mb-8">
      <h2 className="text-xl font-bold mb-4">Record Payment</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Invoice Number</label>
          <select
            value={selectedInvoice}
            onChange={(e) => handleInvoiceChange(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
            required
          >
            <option value="">Select Invoice</option>
            {invoices.map((inv) => (
              <option key={inv.invoice_number} value={inv.invoice_number}>
                {inv.invoice_number} ({inv.member_name})
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Member</label>
          <input
            type="text"
            value={member}
            readOnly
            className="mt-1 block w-full bg-gray-100 border border-gray-300 rounded-md shadow-sm p-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Due Amount</label>
          <input
            type="number"
            value={dueAmount}
            readOnly
            className="mt-1 block w-full bg-gray-100 border border-gray-300 rounded-md shadow-sm p-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Amount to Pay</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
            required
            max={dueAmount}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Payment Date</label>
          <input
            type="date"
            value={paymentDate}
            onChange={(e) => setPaymentDate(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Payment Mode</label>
          <select
            value={paymentMode}
            onChange={(e) => setPaymentMode(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
            required
          >
            <option value="Cash">Cash</option>
            <option value="UPI">UPI</option>
            <option value="Bank">Bank</option>
            <option value="Cheque">Cheque</option>
          </select>
        </div>
      </div>
      <button
        type="submit"
        className="mt-6 w-full bg-blue-600 text-white font-bold py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
      >
        Record Payment
      </button>
    </form>
  );
};

export default PaymentForm;
