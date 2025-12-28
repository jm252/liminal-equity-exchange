'use client';
'use client';
import { Box, Button, Container, Typography, Paper } from '@mui/material';
import Link from 'next/link';

export default function SignInPage() {
    return (
        <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', bgcolor: 'background.default' }}>
            <Container maxWidth="xs">
                <Paper sx={{ p: 4, textAlign: 'center' }}>
                    <Typography variant="h5" gutterBottom fontWeight={600}>
                        Welcome Back
                    </Typography>
                    <Typography variant="body2" color="text.secondary" paragraph>
                        This is a mock authentication page for the MVP.
                    </Typography>
                    <Button
                        component={Link}
                        href="/dashboard"
                        variant="contained"
                        fullWidth
                        size="large"
                        sx={{ mt: 2 }}
                    >
                        Sign In as Seller
                    </Button>
                    <Button
                        component={Link}
                        href="/"
                        variant="text"
                        fullWidth
                        sx={{ mt: 2 }}
                    >
                        Back to Home
                    </Button>
                </Paper>
            </Container>
        </Box>
    );
}
