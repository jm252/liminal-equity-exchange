'use client';
import { Box, Typography, Container, Grid, Card, CardContent, CardActions, Button, Chip, Skeleton } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { Sale } from '@/types';
import { useState } from 'react';
import BidModal from '@/components/buy/BidModal';
import Link from 'next/link';

async function fetchPublicSales(): Promise<Sale[]> {
    // In a real app this would filter for public listings
    const res = await fetch('/api/sales');
    if (!res.ok) throw new Error('Failed to fetch sales');
    return res.json();
}

export default function BuyPage() {
    const { data: sales, isLoading } = useQuery({ queryKey: ['public-sales'], queryFn: fetchPublicSales });
    const [selectedSale, setSelectedSale] = useState<Sale | null>(null);
    const [modalOpen, setModalOpen] = useState(false);

    const handleOpenBid = (sale: Sale) => {
        setSelectedSale(sale);
        setModalOpen(true);
    }

    return (
        <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', py: 8 }}>
            <Container maxWidth="lg">
                <Box sx={{ mb: 6, textAlign: 'center' }}>
                    <Typography variant="h3" component="h1" gutterBottom fontWeight={700} color="primary.main">
                        Browse Opportunities
                    </Typography>
                    <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
                        Access exclusive secondary interests in top-tier private funds.
                        Simple, transparent, and guided.
                    </Typography>
                    <Link href="/" passHref>
                        <Button sx={{ mt: 2 }}>Back Home</Button>
                    </Link>
                </Box>

                {isLoading ? (
                    <Grid container spacing={3}>
                        {[1, 2, 3].map((n) => (
                            <Grid size={{ xs: 12, md: 4 }} key={n}>
                                <Skeleton variant="rectangular" height={250} />
                            </Grid>
                        ))}
                    </Grid>
                ) : (
                    <Grid container spacing={3}>
                        {sales?.map((sale) => (
                            <Grid size={{ xs: 12, md: 4 }} key={sale.id}>
                                <Card variant="outlined" sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                                    <CardContent sx={{ flexGrow: 1 }}>
                                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 2 }}>
                                            <Typography variant="overline" color="text.secondary" fontWeight={600}>
                                                {sale.assetClass}
                                            </Typography>
                                            <Chip label={sale.vintageYear} size="small" variant="filled" />
                                        </Box>
                                        <Typography variant="h6" gutterBottom fontWeight={600}>
                                            {sale.fundName}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary" paragraph>
                                            GP: {sale.gpName}
                                        </Typography>

                                        <Box sx={{ mt: 2, p: 2, bgcolor: 'background.default', borderRadius: 1 }}>
                                            <Typography variant="caption" color="text.secondary" display="block">
                                                INDICATIVE RANGE
                                            </Typography>
                                            {sale.indicativeValuation ? (
                                                <Typography variant="subtitle1" fontWeight={700} color="primary.main">
                                                    ${sale.indicativeValuation.low.toLocaleString()} - ${sale.indicativeValuation.high.toLocaleString()}
                                                </Typography>
                                            ) : (
                                                <Typography variant="subtitle2" color="text.secondary" fontStyle="italic">
                                                    Valuation Pending
                                                </Typography>
                                            )}
                                        </Box>
                                    </CardContent>
                                    <CardActions sx={{ p: 2, pt: 0 }}>
                                        <Button
                                            fullWidth
                                            variant="contained"
                                            onClick={() => handleOpenBid(sale)}
                                        >
                                            Submit Interest
                                        </Button>
                                    </CardActions>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                )}

                {selectedSale && (
                    <BidModal
                        open={modalOpen}
                        onClose={() => setModalOpen(false)}
                        fundName={selectedSale.fundName}
                    />
                )}
            </Container>
        </Box>
    );
}
