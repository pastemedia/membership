import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import PaymentList from './modules/payments/PaymentList';
import { Payment } from './types';

vi.mock('jspdf', () => ({
  jsPDF: vi.fn().mockImplementation(() => ({
    setFontSize: vi.fn(),
    text: vi.fn(),
    save: vi.fn(),
  })),
}));

describe('PaymentList', () => {
  const mockPayments: Payment[] = [
    {
      member_name: 'John Doe',
      invoice_number: 'INV-001',
      amount: 100,
      payment_date: '2023-10-01',
      payment_mode: 'Cash',
    },
  ];

  it('renders payment records correctly', () => {
    render(<PaymentList payments={mockPayments} />);
    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('INV-001')).toBeInTheDocument();
    expect(screen.getByText('100.00')).toBeInTheDocument();
    expect(screen.getByText('2023-10-01')).toBeInTheDocument();
    expect(screen.getByText('Cash')).toBeInTheDocument();
  });
});
