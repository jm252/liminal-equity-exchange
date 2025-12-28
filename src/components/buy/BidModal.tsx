import { Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Button, TextField, FormControlLabel, Checkbox, Box, Typography, RadioGroup, Radio, FormControl, FormLabel } from '@mui/material';
import { useState } from 'react';

export default function BidModal({ open, onClose, fundName }: { open: boolean; onClose: () => void; fundName: string }) {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Mock submission logic
        setTimeout(() => {
            setSubmitted(true);
        }, 1000);
    }

    const handleClose = () => {
        setSubmitted(false);
        onClose();
    }

    return (
        <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
            <DialogTitle>Submit Indicative Offer</DialogTitle>
            <DialogContent>
                {submitted ? (
                    <Box sx={{ py: 4, textAlign: 'center' }}>
                        <Typography variant="h6" color="success.main" gutterBottom>
                            Offer Submitted
                        </Typography>
                        <Typography variant="body1" paragraph>
                            We have notified the seller of your offer. If they wish to proceed with the transfer, we will contact you.
                        </Typography>
                    </Box>
                ) : (
                    <form id="bid-form" onSubmit={handleSubmit}>
                        <DialogContentText paragraph>
                            Express interest in <strong>{fundName}</strong>. This is not a binding commitment to purchase.
                        </DialogContentText>

                        <TextField
                            autoFocus
                            margin="dense"
                            id="amount"
                            label="Offer Amount ($)"
                            type="number"
                            fullWidth
                            variant="outlined"
                            required
                            sx={{ mb: 3 }}
                        />

                        <FormControl component="fieldset" sx={{ mb: 3 }}>
                            <FormLabel component="legend">Size Preference</FormLabel>
                            <RadioGroup row aria-label="size" name="size" defaultValue="full">
                                <FormControlLabel value="full" control={<Radio />} label="Full Transfer" />
                                <FormControlLabel value="partial" control={<Radio />} label="Partial Transfer" />
                            </RadioGroup>
                        </FormControl>

                        <TextField
                            margin="dense"
                            id="note"
                            label="Note to Seller (Optional)"
                            multiline
                            rows={3}
                            fullWidth
                            variant="outlined"
                            sx={{ mb: 3 }}
                        />

                        <FormControlLabel
                            control={<Checkbox required color="primary" />}
                            label={
                                <Typography variant="caption" color="text.secondary">
                                    I understand this is a non-binding indication of interest subject to GP approval and due diligence.
                                </Typography>
                            }
                        />
                    </form>
                )}
            </DialogContent>
            <DialogActions>
                {submitted ? (
                    <Button onClick={handleClose}>Close</Button>
                ) : (
                    <>
                        <Button onClick={handleClose} color="inherit">Cancel</Button>
                        <Button type="submit" form="bid-form" variant="contained" color="primary">Submit Offer</Button>
                    </>
                )}
            </DialogActions>
        </Dialog>
    );
}
