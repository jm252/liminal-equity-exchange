'use client';
import { useState, useEffect } from 'react';
import { useForm, FormProvider, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Box, Stepper, Step, StepLabel, Button, Paper, Container, Typography, Snackbar, Alert } from '@mui/material';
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
    'Transfer basics',
    'Fund details',
    'Your position',
    'Statements & docs',
    'Sale preferences',
    'Confirm & submit',
];

const DRAFT_KEY = 'lex_sell_draft_v1';

export default function SellWizard() {
    const [activeStep, setActiveStep] = useState(0);
    const [draftLoaded, setDraftLoaded] = useState(false);
    const router = useRouter();

    const methods = useForm<SellIntakeFormData>({
        resolver: zodResolver(sellIntakeSchema as any),
        defaultValues,
        mode: 'onTouched',
    });

    const { trigger, handleSubmit, watch, reset, getValues } = methods;

    // Load draft on mount
    useEffect(() => {
        const saved = localStorage.getItem(DRAFT_KEY);
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                reset(parsed);
                setDraftLoaded(true);
            } catch (e) {
                console.error("Failed to load draft", e);
            }
        }
    }, [reset]);

    // Save draft on change
    useEffect(() => {
        const subscription = watch((value) => {
            localStorage.setItem(DRAFT_KEY, JSON.stringify(value));
        });
        return () => subscription.unsubscribe();
    }, [watch]);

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
            localStorage.removeItem(DRAFT_KEY); // Clear draft on success
            router.push(`/dashboard/sales/${data.id}?new=true`);
        }
    });

    const onError = (errors: any) => {
        console.error("Form submission errors:", errors);
        alert("Please check for missing information in previous steps.");
    }

    const handleNext = async () => {
        let isValid = false;

        switch (activeStep) {
            case 0:
                isValid = await trigger('expectationsConfirmed');
                break;
            case 1:
                isValid = await trigger(['fundName', 'gpName', 'assetClass', 'vintageYear']);
                break;
            case 2:
                // Optional fields, but run validation if they have values
                isValid = await trigger(['commitmentAmount', 'paidInCapital', 'unfundedCommitment', 'lastReportedNav', 'lastStatementDate']);
                break;
            case 3:
                // Documents - mostly optional / skipped
                isValid = true;
                break;
            case 4:
                // Dynamic validation
                const { sellSize, pricePreferenceType } = getValues();
                const fieldsToValidate: (keyof SellIntakeFormData)[] = ['sellPreference', 'sellSize', 'pricePreferenceType'];

                if (sellSize === 'PARTIAL') {
                    fieldsToValidate.push('partialSellAmount');
                }
                if (pricePreferenceType === 'CUSTOM') {
                    fieldsToValidate.push('customPriceTarget');
                }

                isValid = await trigger(fieldsToValidate);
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
                await handleSubmit(onSubmit, onError)();
            } else {
                setActiveStep((prev) => prev + 1);
            }
        }
    };

    const handleBack = () => {
        setActiveStep((prev) => prev - 1);
    };

    const handleSaveAndExit = () => {
        localStorage.setItem(DRAFT_KEY, JSON.stringify(getValues()));
        router.push('/');
    };

    const onSubmit: SubmitHandler<SellIntakeFormData> = async (data) => {
        try {
            createSaleMutation.mutate(data);
        } catch (error) {
            console.error("Mutation failed", error);
        }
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
            {draftLoaded && (
                <Snackbar
                    open={draftLoaded}
                    autoHideDuration={4000}
                    onClose={() => setDraftLoaded(false)}
                    anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
                >
                    <Alert severity="info" onClose={() => setDraftLoaded(false)} sx={{ width: '100%' }}>
                        Draft restored from previous session
                    </Alert>
                </Snackbar>
            )}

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
                                <Button onClick={handleSaveAndExit} sx={{ mr: 2 }}>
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
