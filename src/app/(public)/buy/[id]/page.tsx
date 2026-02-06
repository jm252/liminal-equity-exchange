'use client';

import { use, useState } from 'react';
import { Box, Container, Typography, Grid, Paper, Button, Chip, Divider, Link as MuiLink } from '@mui/material';
import { LISTINGS } from '@/data/listings';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import BidModal from '@/components/buy/BidModal';
import Link from 'next/link';

export default function ListingDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const listing = LISTINGS.find((l) => l.id === id);
    const [modalOpen, setModalOpen] = useState(false);

    if (!listing) {
        return (
            <Container sx={{ py: 8, textAlign: 'center' }}>
                <Typography variant="h5">Listing not found</Typography>
                <Button component={Link} href="/buy" sx={{ mt: 2 }}>Back to listings</Button>
            </Container>
        );
    }

    return (
        <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', py: 6 }}>
            <Container maxWidth="lg">
                <Button
                    component={Link}
                    href="/buy"
                    startIcon={<ArrowBackIcon />}
                    sx={{ mb: 3 }}
                >
                    Back to Listings
                </Button>

                {/* Header */}
                <Box sx={{ mb: 4 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
                        <Typography variant="h3" component="h1" fontWeight={700} color="primary.main">
                            {listing.fundName}
                        </Typography>
                        <Chip label={listing.assetClass} color="primary" variant="outlined" />
                    </Box>
                    <Typography variant="h5" color="text.secondary">
                        {listing.gpName} • {listing.vintageYear} Vintage
                    </Typography>
                </Box>

                <Grid container spacing={4}>
                    {/* Main Column */}
                    <Grid size={{ xs: 12, md: 8 }}>
                        {/* Metrics */}
                        <Paper sx={{ p: 4, mb: 4 }}>
                            <Grid container spacing={4}>
                                <Grid size={{ xs: 6, sm: 3 }}>
                                    <Typography variant="caption" color="text.secondary" display="block">Net MOIC</Typography>
                                    <Typography variant="h4" fontWeight={600}>{listing.metrics.moic}x</Typography>
                                </Grid>
                                <Grid size={{ xs: 6, sm: 3 }}>
                                    <Typography variant="caption" color="text.secondary" display="block">Net DPI</Typography>
                                    <Typography variant="h4" fontWeight={600}>{listing.metrics.dpi.toFixed(2)}x</Typography>
                                </Grid>
                                <Grid size={{ xs: 6, sm: 3 }}>
                                    <Typography variant="caption" color="text.secondary" display="block">Net RVPI</Typography>
                                    <Typography variant="h4" fontWeight={600}>{listing.metrics.rvpi.toFixed(2)}x</Typography>
                                </Grid>
                                <Grid size={{ xs: 6, sm: 3 }}>
                                    <Typography variant="caption" color="text.secondary" display="block">Last NAV</Typography>
                                    <Typography variant="h4" fontWeight={600}>${(listing.metrics.lastNav / 1000000).toFixed(2)}M</Typography>
                                </Grid>
                            </Grid>
                        </Paper>

                        {/* Chart */}
                        <Paper sx={{ p: 4, mb: 4 }}>
                            <Typography variant="h6" gutterBottom>NAV Performance</Typography>
                            <Box sx={{ height: 300, width: '100%' }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={listing.chartData}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                        <XAxis dataKey="date" />
                                        <YAxis domain={['auto', 'auto']} />
                                        <Tooltip />
                                        <Line type="monotone" dataKey="nav" stroke="#1976d2" strokeWidth={2} dot={false} />
                                    </LineChart>
                                </ResponsiveContainer>
                            </Box>
                        </Paper>

                        {/* Notes/Strategy */}
                        <Paper sx={{ p: 4 }}>
                            <Typography variant="h6" gutterBottom>Investment Highlights</Typography>
                            <Typography variant="body1" paragraph>
                                Access a mature position in a top-tier {listing.assetClass} fund.
                                The portfolio has shown strong resilience with a {listing.metrics.moic}x MOIC to date.
                            </Typography>
                            <Typography variant="body1">
                                Key drivers include successful exits in the underlying portfolio and markups in late-stage growth assets.
                            </Typography>
                        </Paper>
                    </Grid>

                    {/* Right Column */}
                    <Grid size={{ xs: 12, md: 4 }}>
                        {/* CTA Card */}
                        <Paper sx={{ p: 3, mb: 3, bgcolor: '#f8f9fa' }}>
                            <Typography variant="subtitle1" fontWeight={700} gutterBottom>
                                Interested in this position?
                            </Typography>
                            <Typography variant="body2" color="text.secondary" paragraph>
                                Submit a non-binding offer to start the conversation. No commitment required at this stage.
                            </Typography>
                            <Button
                                variant="contained"
                                fullWidth
                                size="large"
                                onClick={() => setModalOpen(true)}
                            >
                                Submit Non-Binding Offer
                            </Button>
                        </Paper>

                        {/* Documents */}
                        <Paper sx={{ p: 3 }}>
                            <Typography variant="h6" gutterBottom>Data Room</Typography>
                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                {listing.teaserDocs.length > 0 ? (
                                    listing.teaserDocs.map((doc, i) => (
                                        <Button
                                            key={i}
                                            variant="outlined"
                                            startIcon={<PictureAsPdfIcon />}
                                            fullWidth
                                            sx={{ justifyContent: 'flex-start', textAlign: 'left' }}
                                        >
                                            {doc.name}
                                        </Button>
                                    ))
                                ) : (
                                    <Button disabled variant="outlined" fullWidth>
                                        Documents Available Soon
                                    </Button>
                                )}
                            </Box>
                        </Paper>
                    </Grid>
                </Grid>

                {/* Bid Modal */}
                <BidModal
                    open={modalOpen}
                    onClose={() => setModalOpen(false)}
                    fundName={listing.fundName}
                />
            </Container>
        </Box>
    );
}
