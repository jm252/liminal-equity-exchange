import { Box, Stepper, Step, StepLabel, Typography, StepContent } from '@mui/material';
import { SaleStatus } from '@/types';

const steps: { status: SaleStatus; label: string; description: string }[] = [
    { status: 'SUBMITTED', label: 'Submitted', description: 'Sale details submitted for review.' },
    { status: 'POSITION_VERIFICATION', label: 'Position Verification', description: 'Verifying ownership and fund details.' },
    { status: 'TRANSFERABILITY_REVIEW', label: 'Transferability Review', description: 'Checking LPA restrictions and transfer rights.' },
    { status: 'GP_CONTACTED', label: 'GP Contacted', description: 'Formal notification sent to the General Partner.' },
    { status: 'ROFR_WINDOW', label: 'ROFR Window', description: 'Right of First Refusal period active.' },
    { status: 'INDICATIVE_VALUATION_SHARED', label: 'Valuation Shared', description: 'Indicative pricing range provided.' },
    { status: 'INTEREST_COLLECTION', label: 'Interest Collection', description: 'Collecting non-binding bids from buyers.' },
    { status: 'BUYER_SELECTED', label: 'Buyer Selected', description: 'Buyer accepted, proceeding to docs.' },
    { status: 'TRANSFER_DOCS', label: 'Transfer Docs', description: 'Signing Purchase & Sale Agreement.' },
    { status: 'COMPLETED', label: 'Completed', description: 'Transfer finalized and funds settled.' },
];

export default function DealTimeline({ currentStatus }: { currentStatus: SaleStatus }) {
    const activeStep = steps.findIndex((s) => s.status === currentStatus);

    return (
        <Box sx={{ maxWidth: 400 }}>
            <Stepper activeStep={activeStep} orientation="vertical">
                {steps.map((step, index) => (
                    <Step key={step.label}>
                        <StepLabel>
                            <Typography variant="subtitle2">{step.label}</Typography>
                        </StepLabel>
                        <StepContent>
                            <Typography variant="body2" color="text.secondary">
                                {step.description}
                            </Typography>
                        </StepContent>
                    </Step>
                ))}
            </Stepper>
        </Box>
    );
}
