import { Box, Card, CardContent, Typography, Button, List, ListItem, ListItemText, Chip } from '@mui/material';
import { Offer } from '@/types';
import { format } from 'date-fns';

export default function OffersSection({ offers }: { offers: Offer[] }) {
    if (!offers || offers.length === 0) return null;

    return (
        <Box sx={{ mb: 4 }}>
            <Typography variant="h6" gutterBottom>
                Offers Received
            </Typography>
            <List disablePadding>
                {offers.map((offer) => (
                    <Card key={offer.id} variant="outlined" sx={{ mb: 2 }}>
                        <CardContent sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <Box>
                                <Typography variant="h5" color="success.main" fontWeight={600}>
                                    ${offer.amount.toLocaleString()}
                                </Typography>
                                <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', mt: 0.5 }}>
                                    <Chip label={offer.sizeType === 'FULL' ? 'Full Buyout' : 'Partial'} size="small" variant="outlined" />
                                    <Typography variant="caption" color="text.secondary">
                                        Received {format(new Date(offer.createdAt), 'MMM d')}
                                    </Typography>
                                </Box>
                                {offer.note && (
                                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1, fontStyle: 'italic' }}>
                                        "{offer.note}"
                                    </Typography>
                                )}
                            </Box>
                            <Box sx={{ display: 'flex', gap: 1 }}>
                                <Button variant="outlined" color="error">
                                    Decline
                                </Button>
                                <Button variant="contained" color="primary">
                                    Accept Interest
                                </Button>
                            </Box>
                        </CardContent>
                    </Card>
                ))}
            </List>
        </Box>
    );
}
