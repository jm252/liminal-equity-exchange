import { createTheme } from '@mui/material/styles';
import { Inter } from 'next/font/google';

const inter = Inter({
    weight: ['300', '400', '500', '600', '700'],
    subsets: ['latin'],
    display: 'swap',
});

const theme = createTheme({
    palette: {
        mode: 'light',
        primary: {
            main: '#2C3E50', // Slate blue/grey - Trustworthy, professional
            light: '#4B6275',
            dark: '#1A252F',
            contrastText: '#ffffff',
        },
        secondary: {
            main: '#DAA520', // Muted gold - Wealth/Equity accent but restrained
            light: '#E5C163',
            dark: '#A67D18',
            contrastText: '#000000',
        },
        background: {
            default: '#F8FAFC', // Very light grey blue
            paper: '#FFFFFF',
        },
        text: {
            primary: '#1E293B',
            secondary: '#64748B',
        },
        success: {
            main: '#10B981', // Emerald
        },
        warning: {
            main: '#F59E0B', // Amber
        },
        info: {
            main: '#3B82F6', // Blue
        },
        error: {
            main: '#EF4444', // Red
        },
    },
    typography: {
        fontFamily: inter.style.fontFamily,
        h1: {
            fontSize: '2.5rem',
            fontWeight: 600,
            letterSpacing: '-0.02em',
        },
        h2: {
            fontSize: '2rem',
            fontWeight: 600,
            letterSpacing: '-0.01em',
        },
        h3: {
            fontSize: '1.75rem',
            fontWeight: 600,
        },
        h4: {
            fontSize: '1.5rem',
            fontWeight: 500,
        },
        h5: {
            fontSize: '1.25rem',
            fontWeight: 500,
        },
        h6: {
            fontSize: '1rem',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
        },
        button: {
            fontWeight: 600,
            textTransform: 'none', // No uppercase buttons for cleaner look
        }
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 8,
                    boxShadow: 'none',
                    '&:hover': {
                        boxShadow: 'none',
                    },
                },
                containedPrimary: {
                    backgroundColor: '#2C3E50',
                    '&:hover': {
                        backgroundColor: '#1A252F',
                    }
                }
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: 12,
                    boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
                    border: '1px solid #E2E8F0',
                }
            }
        },
        MuiPaper: {
            defaultProps: {
                elevation: 0
            },
            styleOverrides: {
                root: {
                    backgroundImage: 'none'
                }
            }
        },
        MuiTextField: {
            defaultProps: {
                variant: 'outlined',
                size: 'medium'
            },
            styleOverrides: {
                root: {
                    '& .MuiOutlinedInput-root': {
                        borderRadius: 8,
                    }
                }
            }
        },
        MuiStepIcon: {
            styleOverrides: {
                root: {
                    color: '#CBD5E1',
                    '&.Mui-active': {
                        color: '#2C3E50',
                    },
                    '&.Mui-completed': {
                        color: '#2C3E50',
                    },
                }
            }
        },
        MuiChip: {
            styleOverrides: {
                root: {
                    fontWeight: 500,
                },
                filled: {

                }
            }
        }
    },
});

export default theme;
