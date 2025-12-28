import { Box, Typography, Checkbox, FormControlLabel, Card, CardContent, Divider, Grid } from '@mui/material';
import { useFormContext, useWatch } from 'react-hook-form';
import { SellIntakeFormData } from '../schema';

export default function StepReview() {
    const { register, control, formState: { errors } } = useFormContext<SellIntakeFormData>();
    const data = useWatch({ control });

    return (
        <Box sx={{ maxWidth: 600, mx: 'auto' }}>
            <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
                Review & Submit
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph>
                Please review the details below. Once submitted, we will begin the verification process.
            </Typography>

            <Card variant="outlined" sx={{ mb: 4, bgcolor: 'background.default' }}>
                <CardContent>
                    <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                        FUND DETAILS
                    </Typography>
                    <Typography variant="h6" gutterBottom>
                        {data.fundName || 'N/A'}
                    </Typography>
                    <Typography variant="body2" paragraph>
                        GP: {data.gpName} • {data.assetClass} • {data.vintageYear || 'Year N/A'}
                    </Typography>

                    <Divider sx={{ my: 2 }} />

                    <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                        POSITION & PREFERENCES
                    </Typography>
                    <Grid container spacing={1}>
                        <Grid size={{ xs: 6 }}>
                            <Typography variant="body2" color="text.secondary">Commitment:</Typography>
                            <Typography variant="body2" fontWeight={500}>${data.commitmentAmount?.toLocaleString() || 'N/A'}</Typography>
                        </Grid>
                        <Grid size={{ xs: 6 }}>
                            <Typography variant="body2" color="text.secondary">Paid-In:</Typography>
                            <Typography variant="body2" fontWeight={500}>${data.paidInCapital?.toLocaleString() || 'N/A'}</Typography>
                        </Grid>
                        <Grid size={{ xs: 6 }}>
                            <Typography variant="body2" color="text.secondary">Sell Type:</Typography>
                            <Typography variant="body2" fontWeight={500}>{data.sellSize === 'FULL' ? 'Full Exit' : 'Partial'}</Typography>
                        </Grid>
                        <Grid size={{ xs: 6 }}>
                            <Typography variant="body2" color="text.secondary">Valid till:</Typography>
                            <Typography variant="body2" fontWeight={500}>Until Canceled</Typography>
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <FormControlLabel

                    control={
                        <Checkbox
                            {...register('authorizedToSell')}
                            color="primary"
                            sx={{ mt: -0.5 }}
                        />
                    }
                    label={
                        <Typography variant="body2">
                            I confirm that I am the beneficial owner of this interest or authorized to act on their behalf.
                        </Typography>
                    }
                    sx={{ alignItems: 'flex-start' }}
                />
                {errors.authorizedToSell && <Typography variant="caption" color="error">{errors.authorizedToSell.message}</Typography>}

                <FormControlLabel

                    control={
                        <Checkbox
                            {...register('permissionToContactGP')}
                            color="primary"
                            sx={{ mt: -0.5 }}
                        />
                    }
                    label={
                        <Typography variant="body2">
                            I understand that Liminal Equity Exchange may contact the General Partner (GP) to verify this position and confirm transferability.
                        </Typography>
                    }
                    sx={{ alignItems: 'flex-start' }}
                />
                {errors.permissionToContactGP && <Typography variant="caption" color="error">{errors.permissionToContactGP.message}</Typography>}
            </Box>
        </Box>
    );
}
