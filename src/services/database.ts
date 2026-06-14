import Database from "@tauri-apps/plugin-sql";
import { Invoice, Payment } from "../types";

const DB_NAME = "sqlite:membership.db";

export class DatabaseService {
  private static instance: Database | null = null;

  static async getDatabase(): Promise<Database | null> {
    if (typeof window !== "undefined" && !(window as any).__TAURI_INTERNALS__) {
      console.warn("Not running in Tauri environment. Database will not be available.");
      return null;
    }
    if (!this.instance) {
      this.instance = await Database.load(DB_NAME);
      await this.init();
    }
    return this.instance;
  }

  private static async init() {
    const db = this.instance;
    if (!db) return;

    await db.execute(`
      CREATE TABLE IF NOT EXISTS invoices (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        invoice_number TEXT NOT NULL UNIQUE,
        member_name TEXT NOT NULL,
        total_amount REAL NOT NULL,
        due_amount REAL NOT NULL,
        date TEXT NOT NULL
      );
    `);

    await db.execute(`
      CREATE TABLE IF NOT EXISTS payments (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        member_name TEXT NOT NULL,
        invoice_number TEXT NOT NULL,
        amount REAL NOT NULL,
        payment_date TEXT NOT NULL,
        payment_mode TEXT NOT NULL,
        FOREIGN KEY (invoice_number) REFERENCES invoices (invoice_number)
      );
    `);
  }

  // Invoice methods
  static async getInvoices(): Promise<Invoice[]> {
    const db = await this.getDatabase();
    if (!db) return [];
    return await db.select<Invoice[]>("SELECT * FROM invoices ORDER BY date DESC");
  }

  static async addInvoice(invoice: Invoice): Promise<void> {
    const db = await this.getDatabase();
    if (!db) return;
    await db.execute(
      "INSERT INTO invoices (invoice_number, member_name, total_amount, due_amount, date) VALUES (?, ?, ?, ?, ?)",
      [invoice.invoice_number, invoice.member_name, invoice.total_amount, invoice.due_amount, invoice.date]
    );
  }

  static async updateInvoiceDueAmount(invoice_number: string, amountPaid: number): Promise<void> {
    const db = await this.getDatabase();
    if (!db) return;
    await db.execute(
      "UPDATE invoices SET due_amount = due_amount - ? WHERE invoice_number = ?",
      [amountPaid, invoice_number]
    );
  }

  // Payment methods
  static async getPayments(): Promise<Payment[]> {
    const db = await this.getDatabase();
    if (!db) return [];
    return await db.select<Payment[]>("SELECT * FROM payments ORDER BY payment_date DESC");
  }

  static async addPayment(payment: Payment): Promise<void> {
    const db = await this.getDatabase();
    if (!db) return;
    await db.execute(
      "INSERT INTO payments (member_name, invoice_number, amount, payment_date, payment_mode) VALUES (?, ?, ?, ?, ?)",
      [payment.member_name, payment.invoice_number, payment.amount, payment.payment_date, payment.payment_mode]
    );
    await this.updateInvoiceDueAmount(payment.invoice_number, payment.amount);
  }

  static async getInvoiceByNumber(invoice_number: string): Promise<Invoice | null> {
    const db = await this.getDatabase();
    if (!db) return null;
    const results = await db.select<Invoice[]>(
      "SELECT * FROM invoices WHERE invoice_number = ?",
      [invoice_number]
    );
    return results.length > 0 ? results[0] : null;
  }
}
