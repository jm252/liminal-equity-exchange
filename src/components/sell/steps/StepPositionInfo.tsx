import { Box, Typography, TextField, Grid, InputAdornment } from '@mui/material';
import { useFormContext } from 'react-hook-form';
import { SellIntakeFormData } from '../schema';

export default function StepPositionInfo() {
    const { register, formState: { errors } } = useFormContext<SellIntakeFormData>();

    return (
        <Box sx={{ maxWidth: 600, mx: 'auto' }}>
            <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
                Position Details
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph>
                These figures help us estimate the value. It’s okay if you don’t have exact numbers right now.
            </Typography>

            <Grid container spacing={3}>
                <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                        fullWidth
                        label="Commitment Amount"
                        type="number"
                        InputProps={{
                            startAdornment: <InputAdornment position="start">$</InputAdornment>,
                        }}
                        {...register('commitmentAmount', { valueAsNumber: true })}
                        helperText="Total amount you committed to invest"
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                        fullWidth
                        label="Paid-In Capital"
                        type="number"
                        InputProps={{
                            startAdornment: <InputAdornment position="start">$</InputAdornment>,
                        }}
                        {...register('paidInCapital', { valueAsNumber: true })}
                        helperText="Amount actually transferred so far"
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                        fullWidth
                        label="Unfunded Commitment"
                        type="number"
                        InputProps={{
                            startAdornment: <InputAdornment position="start">$</InputAdornment>,
                        }}
                        {...register('unfundedCommitment', { valueAsNumber: true })}
                        helperText="Remaining obligation"
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                        fullWidth
                        label="Last Reported NAV"
                        type="number"
                        InputProps={{
                            startAdornment: <InputAdornment position="start">$</InputAdornment>,
                        }}
                        {...register('lastReportedNav', { valueAsNumber: true })}
                        helperText="Net Asset Value from latest statement"
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                        fullWidth
                        label="Statement Date"
                        type="date"
                        InputLabelProps={{ shrink: true }}
                        {...register('lastStatementDate')}
                    />
                </Grid>
            </Grid>
        </Box>
    );
}
