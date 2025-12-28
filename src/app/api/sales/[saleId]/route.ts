import { NextRequest, NextResponse } from 'next/server';
import { Sale } from '@/types';

// Mock Data (duplicated for simplicity in this file-based mock setup, 
// in a real app this would come from a shared db service)
const sales: Sale[] = [
    {
        id: 'sale-1',
        fundName: 'Sequoia Capital Global Growth Fund III',
        gpName: 'Sequoia',
        assetClass: 'VC',
        vintageYear: 2018,
        commitmentAmount: 500000,
        paidInCapital: 450000,
        lastReportedNav: 850000,
        status: 'INDICATIVE_VALUATION_SHARED',
        indicativeValuation: { low: 750000, high: 900000 },
        createdAt: '2025-12-01T10:00:00Z',
        lastUpdatedAt: '2025-12-28T09:00:00Z',
        sellPreference: 'MAX_PRICE',
        sellSize: 'FULL',
    },
    {
        id: 'sale-2',
        fundName: 'Andreessen Horowitz Fund VI',
        gpName: 'a16z',
        assetClass: 'VC',
        vintageYear: 2019,
        commitmentAmount: 250000,
        paidInCapital: 100000,
        lastReportedNav: 120000,
        status: 'SUBMITTED',
        createdAt: '2025-12-20T14:30:00Z',
        lastUpdatedAt: '2025-12-20T14:30:00Z',
        sellPreference: 'SELL_FAST',
        sellSize: 'FULL',
    }
];

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ saleId: string }> }
) {
    const saleId = (await params).saleId;
    const sale = sales.find((s) => s.id === saleId);

    if (!sale) {
        return NextResponse.json({ error: 'Sale not found' }, { status: 404 });
    }

    return NextResponse.json(sale);
}
