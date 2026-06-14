import { useState, useEffect, useCallback } from "react";
import { DatabaseService } from "./services/database";
import { Invoice, Payment } from "./types";
import InvoiceForm from "./modules/invoices/InvoiceForm";
import InvoiceList from "./modules/invoices/InvoiceList";
import PaymentForm from "./modules/payments/PaymentForm";
import PaymentList from "./modules/payments/PaymentList";

function App() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const invData = await DatabaseService.getInvoices();
      const payData = await DatabaseService.getPayments();
      setInvoices(invData);
      setPayments(payData);
    } catch (error) {
      console.error("Failed to load data:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  if (loading) {
    return <div className="flex items-center justify-center h-screen font-bold text-lg">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        <header className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold text-gray-900">Membership Payment Tracking</h1>
          <p className="mt-2 text-gray-600">Offline Membership Management System</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          <InvoiceForm onInvoiceAdded={loadData} />
          <PaymentForm onPaymentAdded={loadData} />
        </div>

        <InvoiceList invoices={invoices} />
        <PaymentList payments={payments} />
      </div>
    </div>
  );
}

export default App;
