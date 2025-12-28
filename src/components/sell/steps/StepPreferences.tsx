import { Box, Typography, RadioGroup, FormControlLabel, Radio, FormControl, FormLabel, TextField, InputAdornment, Collapse } from '@mui/material';
import { useFormContext, useWatch } from 'react-hook-form';
import { SellIntakeFormData } from '../schema';

export default function StepPreferences() {
    const { register, control } = useFormContext<SellIntakeFormData>();

    const sellSize = useWatch({ control, name: 'sellSize' });
    const pricePreferenceType = useWatch({ control, name: 'pricePreferenceType' });

    return (
        <Box sx={{ maxWidth: 600, mx: 'auto' }}>
            <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
                Sale Preferences
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph>
                Help us understand your goals for this transaction.
            </Typography>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>

                <FormControl>
                    <FormLabel id="goal-label" sx={{ mb: 1, fontWeight: 600, color: 'text.primary' }}>What is your primary goal?</FormLabel>
                    <RadioGroup
                        aria-labelledby="goal-label"
                        defaultValue="NOT_SURE"
                        {...register('sellPreference')}
                    >
                        <FormControlLabel value="MAX_PRICE" control={<Radio />} label="Maximize Price (I can wait)" />
                        <FormControlLabel value="SELL_FAST" control={<Radio />} label="Sell Fast (Speed > Price)" />
                        <FormControlLabel value="NOT_SURE" control={<Radio />} label="I'm not sure yet" />
                    </RadioGroup>
                </FormControl>

                <FormControl>
                    <FormLabel id="size-label" sx={{ mb: 1, fontWeight: 600, color: 'text.primary' }}>How much do you want to sell?</FormLabel>
                    <RadioGroup
                        aria-labelledby="size-label"
                        defaultValue="FULL"
                        {...register('sellSize')}
                    >
                        <FormControlLabel value="FULL" control={<Radio />} label="Sell Entire Position" />
                        <FormControlLabel value="PARTIAL" control={<Radio />} label="Sell Partial Amount" />
                    </RadioGroup>

                    <Collapse in={sellSize === 'PARTIAL'}>
                        <TextField
                            fullWidth
                            label="Amount to Sell"
                            type="number"
                            InputProps={{
                                startAdornment: <InputAdornment position="start">$</InputAdornment>,
                            }}
                            sx={{ mt: 2 }}
                            {...register('partialSellAmount', { valueAsNumber: true })}
                        />
                    </Collapse>
                </FormControl>

                <FormControl>
                    <FormLabel id="price-label" sx={{ mb: 1, fontWeight: 600, color: 'text.primary' }}>Pricing Preference</FormLabel>
                    <RadioGroup
                        aria-labelledby="price-label"
                        defaultValue="RECOMMENDED"
                        {...register('pricePreferenceType')}
                    >
                        <FormControlLabel value="RECOMMENDED" control={<Radio />} label="Show me a recommended range based on market data" />
                        <FormControlLabel value="CUSTOM" control={<Radio />} label="I have a specific target price in mind" />
                    </RadioGroup>

                    <Collapse in={pricePreferenceType === 'CUSTOM'}>
                        <TextField
                            fullWidth
                            label="Target Price (Net to Seller)"
                            type="number"
                            InputProps={{
                                startAdornment: <InputAdornment position="start">$</InputAdornment>,
                            }}
                            sx={{ mt: 2 }}
                            {...register('customPriceTarget', { valueAsNumber: true })}
                        />
                    </Collapse>
                </FormControl>

            </Box>
        </Box>
    );
}
