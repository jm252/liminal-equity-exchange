import { NextRequest, NextResponse } from 'next/server';
import { Offer } from '@/types';

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ saleId: string }> }
) {
    const saleId = (await params).saleId;

    let offers: Offer[] = [];

    if (saleId === 'sale-1') {
        offers = [
            {
                id: 'offer-1',
                saleId: 'sale-1',
                amount: 800000,
                sizeType: 'FULL',
                note: 'Flexible on closing timeline.',
                createdAt: '2025-12-28T12:00:00Z'
            },
            {
                id: 'offer-2',
                saleId: 'sale-1',
                amount: 825000,
                sizeType: 'FULL',
                createdAt: '2025-12-28T14:00:00Z'
            }
        ]
    }

    return NextResponse.json(offers);
}
