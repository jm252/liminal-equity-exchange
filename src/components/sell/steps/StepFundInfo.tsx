import { Box, Typography, TextField, MenuItem, Grid } from '@mui/material';
import { useFormContext, Controller } from 'react-hook-form';
import { SellIntakeFormData } from '../schema';

export default function StepFundInfo() {
    const { register, control, formState: { errors } } = useFormContext<SellIntakeFormData>();

    return (
        <Box sx={{ maxWidth: 600, mx: 'auto' }}>
            <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
                What are you selling?
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph>
                Provide the basic details of the fund interest.
            </Typography>

            <Grid container spacing={3}>
                <Grid size={{ xs: 12 }}>
                    <TextField
                        fullWidth
                        label="Fund Name"
                        placeholder="e.g. Sequoia Capital Global Growth Fund III"
                        {...register('fundName')}
                        error={!!errors.fundName}
                        helperText={errors.fundName?.message}
                    />
                </Grid>
                <Grid size={{ xs: 12 }}>
                    <TextField
                        fullWidth
                        label="General Partner (GP) Name"
                        placeholder="e.g. Sequoia"
                        {...register('gpName')}
                        error={!!errors.gpName}
                        helperText={errors.gpName?.message}
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                    <Controller
                        name="assetClass"
                        control={control}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                select
                                fullWidth
                                label="Asset Class"
                                error={!!errors.assetClass}
                                helperText={errors.assetClass?.message}
                            >
                                <MenuItem value="VC">Venture Capital</MenuItem>
                                <MenuItem value="PE">Private Equity</MenuItem>
                                <MenuItem value="RE">Real Estate</MenuItem>
                                <MenuItem value="CREDIT">Private Credit</MenuItem>
                                <MenuItem value="OTHER">Other</MenuItem>
                            </TextField>
                        )}
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                        fullWidth
                        label="Vintage Year"
                        type="number"
                        placeholder="e.g. 2018"
                        {...register('vintageYear', { valueAsNumber: true })}
                        error={!!errors.vintageYear}
                        helperText={errors.vintageYear?.message}
                    />
                </Grid>
            </Grid>
        </Box>
    );
}
