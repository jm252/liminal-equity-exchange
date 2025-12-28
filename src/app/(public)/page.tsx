'use client';
import { Box, Button, Container, Typography, Paper } from '@mui/material';
import Link from 'next/link';

export default function Home() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        bgcolor: 'background.default',
      }}
    >
      {/* Simple Header */}
      <Box sx={{ py: 2, px: 3, bgcolor: 'background.paper', borderBottom: '1px solid', borderColor: 'divider' }}>
        <Container maxWidth="lg" sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6" color="primary.main" sx={{ fontWeight: 700, letterSpacing: '0.05em' }}>
            LIMINAL
          </Typography>
          <Box>
            <Button component={Link} href="/buy" color="inherit" sx={{ mr: 2 }}>
              Buy
            </Button>
            <Button component={Link} href="/sell/start" color="inherit" sx={{ mr: 2 }}>
              Sell
            </Button>
            <Button component={Link} href="/dashboard" variant="contained" color="primary">
              Sign In
            </Button>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="md" sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', py: 8 }}>
        <Paper sx={{ p: 6, textAlign: 'center', mb: 4 }}>
          <Typography variant="h2" component="h1" gutterBottom sx={{ color: 'primary.dark' }}>
            Liquidity for Private Assets
          </Typography>
          <Typography variant="h5" color="text.secondary" paragraph sx={{ mb: 4, maxWidth: '600px', mx: 'auto' }}>
            A transparent, professional platform for transferring interests in private funds.
            Connect with accredited buyers in a compliant, guided environment.
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
            <Button
              component={Link}
              href="/sell/start"
              variant="contained"
              size="large"
              sx={{ px: 4, py: 1.5, fontSize: '1.1rem' }}
            >
              Start a Sale
            </Button>
            <Button
              component={Link}
              href="/buy"
              variant="outlined"
              size="large"
              sx={{ px: 4, py: 1.5, fontSize: '1.1rem' }}
            >
              Browse Listings
            </Button>
          </Box>
        </Paper>

        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="caption" color="text.disabled">
            Liminal Equity Exchange is not a registered broker-dealer. All transfers subject to GP approval.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
