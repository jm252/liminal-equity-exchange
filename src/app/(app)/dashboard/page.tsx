'use client';
import { useQuery } from '@tanstack/react-query';
import { Box, Typography, Button, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Skeleton, Chip, Divider } from '@mui/material';
import Link from 'next/link';
import StatusPill from '@/components/common/StatusPill';
import { Sale, Interest } from '@/types';
import { format } from 'date-fns';

async function fetchSales(): Promise<Sale[]> {
    const res = await fetch('/api/sales');
    if (!res.ok) throw new Error('Failed to fetch sales');
    return res.json();
}

async function fetchInterests(): Promise<Interest[]> {
    const res = await fetch('/api/interests');
    if (!res.ok) throw new Error('Failed to fetch interests');
    return res.json();
}

export default function DashboardPage() {
    const { data: sales, isLoading: salesLoading } = useQuery({ queryKey: ['sales'], queryFn: fetchSales });
    const { data: interests, isLoading: interestsLoading } = useQuery({ queryKey: ['interests'], queryFn: fetchInterests });

    const isLoading = salesLoading || interestsLoading;

    if (isLoading) {
        return (
            <Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                    <Skeleton variant="text" width={200} height={40} />
                    <Skeleton variant="rectangular" width={120} height={36} />
                </Box>
                <Skeleton variant="rectangular" height={200} sx={{ mb: 4 }} />
                <Skeleton variant="rectangular" height={200} />
            </Box>
        );
    }

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                <Typography variant="h4" component="h1" sx={{ fontWeight: 600 }}>
                    Dashboard
                </Typography>
                <Box>
                    <Button
                        component={Link}
                        href="/buy"
                        variant="outlined"
                        sx={{ mr: 2 }}
                    >
                        Browse Listings
                    </Button>
                    <Button
                        component={Link}
                        href="/sell/start"
                        variant="contained"
                        color="primary"
                    >
                        Start New Transfer
                    </Button>
                </Box>
            </Box>

            {/* SALES SECTION */}
            <Box sx={{ mb: 6 }}>
                <Typography variant="h6" gutterBottom sx={{ mb: 2, fontWeight: 600, color: 'text.secondary', textTransform: 'uppercase', fontSize: '0.875rem', letterSpacing: '0.05em' }}>
                    My Deals (Selling)
                </Typography>

                {sales && sales.length === 0 ? (
                    <Paper variant="outlined" sx={{ p: 6, textAlign: 'center', bgcolor: 'background.default', borderStyle: 'dashed' }}>
                        <Typography variant="body1" color="text.secondary" gutterBottom>
                            You haven't initiated any transfers yet.
                        </Typography>
                        <Button component={Link} href="/sell/start" sx={{ mt: 1 }}>
                            Start a Transfer
                        </Button>
                    </Paper>
                ) : (
                    <TableContainer component={Paper} variant="outlined">
                        <Table sx={{ minWidth: 650 }} aria-label="sales table">
                            <TableHead sx={{ bgcolor: 'background.default' }}>
                                <TableRow>
                                    <TableCell>Fund & GP</TableCell>
                                    <TableCell>Status</TableCell>
                                    <TableCell>Indicative Valuation</TableCell>
                                    <TableCell>Last Update</TableCell>
                                    <TableCell align="right">Action</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {sales?.map((sale) => (
                                    <TableRow
                                        key={sale.id}
                                        sx={{ '&:last-child td, &:last-child th': { border: 0 }, '&:hover': { bgcolor: 'action.hover' } }}
                                    >
                                        <TableCell component="th" scope="row">
                                            <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                                                {sale.fundName}
                                            </Typography>
                                            <Typography variant="caption" color="text.secondary">
                                                {sale.gpName} • {sale.vintageYear}
                                            </Typography>
                                        </TableCell>
                                        <TableCell>
                                            <StatusPill status={sale.status} />
                                        </TableCell>
                                        <TableCell>
                                            {sale.indicativeValuation ? (
                                                <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
                                                    ${sale.indicativeValuation.low.toLocaleString()} - ${sale.indicativeValuation.high.toLocaleString()}
                                                </Typography>
                                            ) : (
                                                <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic' }}>
                                                    Pending
                                                </Typography>
                                            )}
                                        </TableCell>
                                        <TableCell>
                                            <Typography variant="body2">
                                                {format(new Date(sale.lastUpdatedAt), 'MMM d, yyyy')}
                                            </Typography>
                                        </TableCell>
                                        <TableCell align="right">
                                            <Button
                                                component={Link}
                                                href={`/dashboard/sales/${sale.id}`}
                                                size="small"
                                                variant="outlined"
                                            >
                                                View Deal
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                )}
            </Box>

            <Divider sx={{ mb: 6 }} />

            {/* BUYS / INTERESTS SECTION */}
            <Box>
                <Typography variant="h6" gutterBottom sx={{ mb: 2, fontWeight: 600, color: 'text.secondary', textTransform: 'uppercase', fontSize: '0.875rem', letterSpacing: '0.05em' }}>
                    My Interests (Buying)
                </Typography>

                {interests && interests.length === 0 ? (
                    <Paper variant="outlined" sx={{ p: 6, textAlign: 'center', bgcolor: 'background.default', borderStyle: 'dashed' }}>
                        <Typography variant="body1" color="text.secondary" gutterBottom>
                            You haven't submitted interest in any transfers yet.
                        </Typography>
                        <Button component={Link} href="/buy" sx={{ mt: 1 }}>
                            Browse Listings
                        </Button>
                    </Paper>
                ) : (
                    <TableContainer component={Paper} variant="outlined">
                        <Table sx={{ minWidth: 650 }} aria-label="interests table">
                            <TableHead sx={{ bgcolor: 'background.default' }}>
                                <TableRow>
                                    <TableCell>Fund & GP</TableCell>
                                    <TableCell>Bid Amount</TableCell>
                                    <TableCell>Status</TableCell>
                                    <TableCell>Submitted Date</TableCell>
                                    <TableCell align="right">Action</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {interests?.map((interest) => (
                                    <TableRow
                                        key={interest.id}
                                        sx={{ '&:last-child td, &:last-child th': { border: 0 }, '&:hover': { bgcolor: 'action.hover' } }}
                                    >
                                        <TableCell component="th" scope="row">
                                            <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                                                {interest.fundName}
                                            </Typography>
                                            <Typography variant="caption" color="text.secondary">
                                                {interest.gpName}
                                            </Typography>
                                        </TableCell>
                                        <TableCell>
                                            <Typography variant="body2" fontWeight={500}>
                                                ${interest.amount.toLocaleString()}
                                            </Typography>
                                        </TableCell>
                                        <TableCell>
                                            <Chip
                                                label={interest.status.replace('_', ' ')}
                                                size="small"
                                                color={interest.status === 'ACCEPTED' ? 'success' : interest.status === 'DECLINED' ? 'error' : 'default'}
                                                variant={interest.status === 'SUBMITTED' ? 'outlined' : 'filled'}
                                            />
                                        </TableCell>
                                        <TableCell>
                                            <Typography variant="body2">
                                                {format(new Date(interest.submittedAt), 'MMM d, yyyy')}
                                            </Typography>
                                        </TableCell>
                                        <TableCell align="right">
                                            <Button size="small" disabled>
                                                Details
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                )}
            </Box>

        </Box>
    );
}
