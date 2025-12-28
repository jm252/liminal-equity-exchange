import { Box, Card, CardContent, Typography, Alert, Divider } from '@mui/material';

export default function ValuationCard({ valuation }: { valuation?: { low: number; high: number } }) {
    if (!valuation) {
        return (
            <Card variant="outlined" sx={{ mb: 4, bgcolor: 'background.default', borderStyle: 'dashed' }}>
                <CardContent sx={{ textAlign: 'center', py: 4 }}>
                    <Typography variant="subtitle1" color="text.secondary">
                        Indicative Valuation Pending
                    </Typography>
                    <Typography variant="caption" color="text.disabled">
                        We are currently analyzing recent secondary market data for this fund.
                    </Typography>
                </CardContent>
            </Card>
        )
    }

    return (
        <Card variant="outlined" sx={{ mb: 4, borderColor: 'primary.main', boxShadow: 2 }}>
            <CardContent>
                <Typography variant="overline" color="text.secondary" fontWeight={600}>
                    INDICATIVE VALUATION RANGE
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1, my: 1 }}>
                    <Typography variant="h4" color="primary.dark" fontWeight={700}>
                        ${valuation.low.toLocaleString()}
                    </Typography>
                    <Typography variant="h5" color="text.secondary">
                        –
                    </Typography>
                    <Typography variant="h4" color="primary.dark" fontWeight={700}>
                        ${valuation.high.toLocaleString()}
                    </Typography>
                </Box>

                <Divider sx={{ my: 2 }} />

                <Alert severity="info" sx={{ bgcolor: 'transparent', p: 0 }}>
                    <Typography variant="caption" color="text.secondary">
                        This range is based on recent secondary transactions in similar vintage funds. It is <strong>not a guarantee of execution</strong>. Final price depends on buyer demand and GP approval.
                    </Typography>
                </Alert>
            </CardContent>
        </Card>
    );
}
