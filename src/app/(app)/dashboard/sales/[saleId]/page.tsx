'use client';
import { useQuery } from '@tanstack/react-query';
import { Box, Grid, Typography, Skeleton, Button, Chip, Alert, IconButton } from '@mui/material';
import { useRouter, useSearchParams } from 'next/navigation';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CloseIcon from '@mui/icons-material/Close';
import StatusPill from '@/components/common/StatusPill';
import DealTimeline from '@/components/dashboard/DealTimeline';
import TasksList from '@/components/dashboard/TasksList';
import ValuationCard from '@/components/dashboard/ValuationCard';
import OffersSection from '@/components/dashboard/OffersSection';
import UpdatesFeed from '@/components/dashboard/UpdatesFeed';
import { Sale, Task, Offer, SaleUpdate } from '@/types';
import Link from 'next/link';
import { use, useState, useEffect } from 'react';

// Data Fetchers
async function fetchSale(id: string): Promise<Sale> {
    const res = await fetch(`/api/sales/${id}`);
    if (!res.ok) throw new Error('Failed to fetch sale');
    return res.json();
}

async function fetchTasks(id: string): Promise<Task[]> {
    const res = await fetch(`/api/sales/${id}/tasks`);
    if (!res.ok) throw new Error('Failed to fetch tasks');
    return res.json();
}

async function fetchOffers(id: string): Promise<Offer[]> {
    const res = await fetch(`/api/sales/${id}/offers`);
    if (!res.ok) throw new Error('Failed to fetch offers');
    return res.json();
}

async function fetchUpdates(id: string): Promise<SaleUpdate[]> {
    const res = await fetch(`/api/sales/${id}/updates`);
    if (!res.ok) throw new Error('Failed to fetch updates');
    return res.json();
}

export default function SaleDetailPage({ params }: { params: Promise<{ saleId: string }> }) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { saleId } = use(params);
    const [showBanner, setShowBanner] = useState(false);

    useEffect(() => {
        if (searchParams.get('new') === 'true') {
            setShowBanner(true);
        }
    }, [searchParams]);

    const { data: sale, isLoading: saleLoading } = useQuery({
        queryKey: ['sale', saleId],
        queryFn: () => fetchSale(saleId)
    });

    const { data: tasks } = useQuery({
        queryKey: ['tasks', saleId],
        queryFn: () => fetchTasks(saleId),
        enabled: !!sale
    });

    const { data: offers } = useQuery({
        queryKey: ['offers', saleId],
        queryFn: () => fetchOffers(saleId),
        enabled: !!sale
    });

    const { data: updates } = useQuery({
        queryKey: ['updates', saleId],
        queryFn: () => fetchUpdates(saleId),
        enabled: !!sale
    });

    if (saleLoading) {
        return (
            <Box>
                <Skeleton variant="text" width={100} height={40} sx={{ mb: 2 }} />
                <Skeleton variant="rectangular" height={200} sx={{ mb: 4 }} />
                <Grid container spacing={4}>
                    <Grid size={{ xs: 12, md: 8 }}><Skeleton variant="rectangular" height={400} /></Grid>
                    <Grid size={{ xs: 12, md: 4 }}><Skeleton variant="rectangular" height={600} /></Grid>
                </Grid>
            </Box>
        )
    }

    if (!sale) return <Typography>Sale not found</Typography>;

    return (
        <Box>
            {showBanner && (
                <Alert
                    severity="success"
                    sx={{ mb: 2 }}
                    action={
                        <IconButton aria-label="close" color="inherit" size="small" onClick={() => setShowBanner(false)}>
                            <CloseIcon fontSize="inherit" />
                        </IconButton>
                    }
                >
                    Submitted. We’ll review transferability and coordinate with the GP. Typical timeline: 4–10 weeks.
                </Alert>
            )}
            {/* Header */}
            <Button
                startIcon={<ArrowBackIcon />}
                onClick={() => router.push('/dashboard')}
                sx={{ mb: 2 }}
            >
                Back to Dashboard
            </Button>

            <Box sx={{ mb: 4 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
                    <Typography variant="h4" component="h1" fontWeight={700}>
                        {sale.fundName}
                    </Typography>
                    <StatusPill status={sale.status} />
                </Box>
                <Typography variant="subtitle1" color="text.secondary">
                    {sale.gpName} • {sale.vintageYear} • {sale.assetClass}
                </Typography>
            </Box>

            <Grid container spacing={4}>
                {/* Main Column */}
                <Grid size={{ xs: 12, md: 8 }}>

                    {/* Status Explanation - Dynamic based on status */}
                    <Box sx={{ mb: 4, p: 3, bgcolor: 'primary.main', color: 'primary.contrastText', borderRadius: 2 }}>
                        <Typography variant="h6" gutterBottom>
                            What's Happening Now
                        </Typography>
                        <Typography variant="body1">
                            {getStatusExplanation(sale.status)}
                        </Typography>
                        <Box sx={{ mt: 2, display: 'flex', gap: 4 }}>
                            <Box>
                                <Typography variant="caption" sx={{ opacity: 0.8 }}>Next Step Owner</Typography>
                                <Typography variant="subtitle2">Liminal Ops Team</Typography>
                            </Box>
                            <Box>
                                <Typography variant="caption" sx={{ opacity: 0.8 }}>Est. Time</Typography>
                                <Typography variant="subtitle2">3-5 Days</Typography>
                            </Box>
                        </Box>
                    </Box>

                    <TasksList tasks={tasks || []} />

                    <ValuationCard valuation={sale.indicativeValuation} />

                    <OffersSection offers={offers || []} />

                    <UpdatesFeed updates={updates || []} />

                </Grid>

                {/* Sidebar Column */}
                <Grid size={{ xs: 12, md: 4 }}>
                    <Box sx={{ position: 'sticky', top: 24 }}>
                        <Typography variant="h6" gutterBottom color="text.secondary">
                            Transfer Status
                        </Typography>
                        <DealTimeline currentStatus={sale.status} />
                    </Box>
                </Grid>
            </Grid>
        </Box>
    );
}

function getStatusExplanation(status: string): string {
    switch (status) {
        case 'SUBMITTED':
            return "We have received your submission. Our team is currently reviewing the details to ensure we have everything needed to proceed to position verification.";
        case 'INDICATIVE_VALUATION_SHARED':
            return "Based on market data, we've provided an indicative valuation range. Review this range to decide if you'd like to proceed to collecting buyer interest.";
        default:
            return "The secondary transfer is progressing through the standard workflow.";
    }
}
