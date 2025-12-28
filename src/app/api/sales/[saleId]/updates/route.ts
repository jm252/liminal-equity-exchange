import { NextRequest, NextResponse } from 'next/server';
import { SaleUpdate } from '@/types';

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ saleId: string }> }
) {
    const saleId = (await params).saleId;

    const updates: SaleUpdate[] = [
        {
            id: 'update-1',
            saleId: saleId,
            timestamp: '2025-12-28T09:00:00Z',
            type: 'STATUS_CHANGE',
            title: 'Status Updated: Indicative Valuation Shared',
            message: 'We have updated the valuation range based on recent market activity.'
        },
        {
            id: 'update-2',
            saleId: saleId,
            timestamp: '2025-12-26T15:00:00Z',
            type: 'GP_RESPONSE',
            title: 'GP Contacted',
            message: 'The GP has been notified of the potential transfer.'
        }
    ];

    return NextResponse.json(updates);
}
