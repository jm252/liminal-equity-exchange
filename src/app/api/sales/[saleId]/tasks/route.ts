import { NextRequest, NextResponse } from 'next/server';
import { Task } from '@/types';

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ saleId: string }> }
) {
    const saleId = (await params).saleId;

    // Mock tasks based on sale ID
    let tasks: Task[] = [];

    if (saleId === 'sale-1') {
        tasks = [
            {
                id: 'task-1',
                saleId: 'sale-1',
                title: 'Review Indicative Valuation',
                description: 'We have received an improved indicative range. Please review to proceed.',
                ctaLabel: 'Review Valuation',
                status: 'OPEN'
            }
        ];
    }

    return NextResponse.json(tasks);
}
