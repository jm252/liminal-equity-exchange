'use client';

import { Box, Button, Container, Typography, Paper, Grid, Stepper, Step, StepLabel } from '@mui/material';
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
      {/* Header */}
      <Box sx={{ py: 2, px: 3, bgcolor: 'background.paper', borderBottom: '1px solid', borderColor: 'divider' }}>
        <Container maxWidth="lg" sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
            <Typography
              variant="h5"
              color="primary.main"
              sx={{ fontWeight: 900, lineHeight: 1, letterSpacing: '-0.02em' }}
            >
              LEX
            </Typography>
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ fontSize: '0.6rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}
            >
              Liminal Equity Exchange
            </Typography>
          </Box>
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

      {/* Main content */}
      <Container
        maxWidth="md"
        sx={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          py: 8,
        }}
      >
        {/* Hero */}
        <Paper sx={{ p: 6, textAlign: 'center', mb: 3 }}>
          <Typography variant="h2" component="h1" gutterBottom sx={{ color: 'primary.dark' }}>
            Liquidity for Private Fund Interests
          </Typography>
          <Typography
            variant="h5"
            color="text.secondary"
            paragraph
            sx={{ mb: 4, maxWidth: '650px', mx: 'auto' }}
          >
            A transparent, GP-trusted platform for transferring interests in private funds.
            Guiding sellers through compliant transfers and connecting them with accredited buyers.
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
              Browse Interests
            </Button>
          </Box>
        </Paper>

        {/* How it works (compact) */}
        <Paper sx={{ p: 4, mb: 4 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 700, textAlign: 'center', mb: 2 }}>
            How it works
          </Typography>

          {/* Horizontal progression */}
          <Stepper
            alternativeLabel
            activeStep={2}
            sx={{
              mb: 1.5,
              '& .MuiStepLabel-label': { fontWeight: 600 },
              // reduce vertical padding so it feels compact
              '& .MuiStepLabel-labelContainer': { mt: 0.5 },
            }}
          >
            <Step>
              <StepLabel>Initiate transfer request</StepLabel>
            </Step>
            <Step>
              <StepLabel>GP consent & ROFR review</StepLabel>
            </Step>
            <Step>
              <StepLabel>Buyer selection &amp; transfer execution</StepLabel>
            </Step>
          </Stepper>

          {/* Timeline (no title) */}
          <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', mt: 1 }}>
            Most transfers complete within <strong>4–10 weeks</strong>, depending on fund terms and GP approval.
          </Typography>
        </Paper>

        {/* Disclaimer */}
        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="caption" color="text.disabled">
            Liminal Equity Exchange is not a registered broker-dealer. All transfers subject to GP approval.
          </Typography>
        </Box>
      </Container>

      {/* Footer */}
      <Box
        sx={{
          py: 1,
          textAlign: 'center',
          borderTop: '1px solid',
          borderColor: 'divider',
          bgcolor: 'background.paper',
        }}
      >
        <Container maxWidth="lg">
          <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 1 }}>
            © 2025 Liminal Equity Exchange. All rights reserved.
          </Typography>
        </Container>
      </Box>
    </Box>
  );
}
