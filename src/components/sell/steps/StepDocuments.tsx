import { Box, Typography, Button, Paper } from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

export default function StepDocuments() {
    return (
        <Box sx={{ maxWidth: 600, mx: 'auto' }}>
            <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
                Documents
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph>
                Upload your latest capital account statement. This verifies your ownership and speeds up the process.
            </Typography>

            <Paper
                variant="outlined"
                sx={{
                    p: 4,
                    textAlign: 'center',
                    borderStyle: 'dashed',
                    bgcolor: 'background.default',
                    cursor: 'pointer',
                    '&:hover': { bgcolor: 'action.hover' }
                }}
            >
                <CloudUploadIcon sx={{ fontSize: 48, color: 'text.secondary', mb: 2 }} />
                <Typography variant="h6" gutterBottom>
                    Click to upload statement
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    PDF, JPG, or PNG (Max 10MB)
                </Typography>
            </Paper>

            <Box sx={{ mt: 2 }}>
                <Typography variant="caption" color="text.secondary">
                    You can also upload the Limited Partnership Agreement (LPA) if available.
                </Typography>
            </Box>
        </Box>
    );
}
