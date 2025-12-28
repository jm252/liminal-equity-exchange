import { NextRequest, NextResponse } from 'next/server';
import { Interest } from '@/types';

// Mock Data for User Interests
let interests: Interest[] = [
    {
        id: 'interest-1',
        saleId: 'sale-external-1',
        fundName: 'Tiger Global PEP XII',
        gpName: 'Tiger Global',
        amount: 1500000,
        status: 'SUBMITTED',
        submittedAt: '2025-12-27T10:00:00Z',
    },
    {
        id: 'interest-2',
        saleId: 'sale-external-2',
        fundName: 'Coatue Growth IV',
        gpName: 'Coatue',
        amount: 750000,
        status: 'UNDER_REVIEW',
        submittedAt: '2025-12-20T14:30:00Z',
    }
];

export async function GET() {
    return NextResponse.json(interests);
}
