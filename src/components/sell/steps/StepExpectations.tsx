import { Box, Typography, Checkbox, FormControlLabel, Alert } from '@mui/material';
import { useFormContext } from 'react-hook-form';
import { SellIntakeFormData } from '../schema';

export default function StepExpectations() {
    const { register, formState: { errors } } = useFormContext<SellIntakeFormData>();

    return (
        <Box sx={{ maxWidth: 600, mx: 'auto' }}>
            <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
                Before we begin
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph>
                Private fund transfers are complex and require time and approval. Please review the following to set the right expectations.
            </Typography>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 4 }}>
                <Alert severity="info" icon={false} sx={{ bgcolor: 'background.default' }}>
                    <Typography variant="subtitle2" gutterBottom>
                        <strong>Timeline: 4–10 Weeks</strong>
                    </Typography>
                    <Typography variant="body2">
                        Secondary transfers involve GP approval, ROFR windows, and document processing. This process takes time.
                    </Typography>
                </Alert>
                <Alert severity="info" icon={false} sx={{ bgcolor: 'background.default' }}>
                    <Typography variant="subtitle2" gutterBottom>
                        <strong>Subject to GP Approval</strong>
                    </Typography>
                    <Typography variant="body2">
                        Almost all transfers require the General Partner (GP) to approve both the transfer itself and the prospective buyer.
                    </Typography>
                </Alert>
            </Box>

            <FormControlLabel
                control={
                    <Checkbox
                        {...register('expectationsConfirmed')}
                        color="primary"
                    />
                }
                label={
                    <Typography variant="body1">
                        I understand that this secondary transfer is subject to GP approval and timelines may vary.
                    </Typography>
                }
            />
            {errors.expectationsConfirmed && (
                <Typography variant="caption" color="error">
                    {errors.expectationsConfirmed.message}
                </Typography>
            )}
        </Box>
    );
}
