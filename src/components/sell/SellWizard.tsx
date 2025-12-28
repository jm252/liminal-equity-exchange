'use client';
import { useState } from 'react';
import { useForm, FormProvider, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Box, Stepper, Step, StepLabel, Button, Paper, Container, Typography } from '@mui/material';
import { useRouter } from 'next/navigation';
import { sellIntakeSchema, SellIntakeFormData, defaultValues } from './schema';
import StepExpectations from './steps/StepExpectations';
import StepFundInfo from './steps/StepFundInfo';
import StepPositionInfo from './steps/StepPositionInfo';
import StepDocuments from './steps/StepDocuments';
import StepPreferences from './steps/StepPreferences';
import StepReview from './steps/StepReview';
import { useMutation } from '@tanstack/react-query';

const steps = [
    'Expectations',
    'Fund Info',
    'Position',
    'Documents',
    'Preferences',
    'Review',
];

export default function SellWizard() {
    const [activeStep, setActiveStep] = useState(0);
    const router = useRouter();

    const methods = useForm<SellIntakeFormData>({
        resolver: zodResolver(sellIntakeSchema),
        defaultValues,
        mode: 'onTouched', // Validate on blur/change to give immediate feedback
    });

    const { trigger, handleSubmit } = methods;

    const createSaleMutation = useMutation({
        mutationFn: async (data: SellIntakeFormData) => {
            const res = await fetch('/api/sales', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });
            if (!res.ok) throw new Error('Failed to create sale');
            return res.json();
        },
        onSuccess: (data) => {
            router.push(`/dashboard/sales/${data.id}?new=true`);
        }
    });

    const handleNext = async () => {
        let isValid = false;

        // Validate current step fields before proceeding
        switch (activeStep) {
            case 0:
                isValid = await trigger('expectationsConfirmed');
                break;
            case 1:
                isValid = await trigger(['fundName', 'gpName', 'assetClass', 'vintageYear']);
                break;
            case 2:
                // Optional fields, but run validation if they have values (handled by schema)
                isValid = await trigger(['commitmentAmount', 'paidInCapital', 'unfundedCommitment', 'lastReportedNav', 'lastStatementDate']);
                break;
            case 3:
                // Documents - mostly optional / skipped
                isValid = true;
                break;
            case 4:
                isValid = await trigger(['sellPreference', 'sellSize', 'partialSellAmount', 'pricePreferenceType', 'customPriceTarget']);
                break;
            case 5:
                // Final review
                isValid = await trigger(['authorizedToSell', 'permissionToContactGP']);
                break;
            default:
                isValid = true;
        }

        if (isValid) {
            if (activeStep === steps.length - 1) {
                await handleSubmit(onSubmit)();
            } else {
                setActiveStep((prev) => prev + 1);
            }
        }
    };

    const handleBack = () => {
        setActiveStep((prev) => prev - 1);
    };

    const onSubmit: SubmitHandler<SellIntakeFormData> = async (data) => {
        createSaleMutation.mutate(data);
    };

    function getStepContent(step: number) {
        switch (step) {
            case 0:
                return <StepExpectations />;
            case 1:
                return <StepFundInfo />;
            case 2:
                return <StepPositionInfo />;
            case 3:
                return <StepDocuments />;
            case 4:
                return <StepPreferences />;
            case 5:
                return <StepReview />;
            default:
                return 'Unknown step';
        }
    }

    return (
        <Container maxWidth="md" sx={{ py: 6 }}>
            <Paper sx={{ p: { xs: 2, md: 4 } }}>
                <Box sx={{ mb: 4 }}>
                    <Typography variant="h4" gutterBottom align="center" sx={{ mb: 3 }}>
                        Sell Your Private Interest
                    </Typography>
                    <Stepper activeStep={activeStep} alternativeLabel>
                        {steps.map((label) => (
                            <Step key={label}>
                                <StepLabel>{label}</StepLabel>
                            </Step>
                        ))}
                    </Stepper>
                </Box>

                <FormProvider {...methods}>
                    <Box component="form" noValidate sx={{ mt: 4, minHeight: '300px' }}>
                        {getStepContent(activeStep)}

                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 6, borderTop: '1px solid', borderColor: 'divider', pt: 3 }}>
                            <Button
                                disabled={activeStep === 0}
                                onClick={handleBack}
                                sx={{ mr: 1 }}
                            >
                                Back
                            </Button>
                            <Box>
                                <Button onClick={() => router.push('/')} sx={{ mr: 2 }}>
                                    Save & Exit
                                </Button>
                                <Button
                                    variant="contained"
                                    onClick={handleNext}
                                    disabled={createSaleMutation.isPending}
                                >
                                    {activeStep === steps.length - 1 ? (createSaleMutation.isPending ? 'Submitting...' : 'Submit Sale') : 'Continue'}
                                </Button>
                            </Box>

                        </Box>
                    </Box>
                </FormProvider>
            </Paper>
        </Container>
    );
}
