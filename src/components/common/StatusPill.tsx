import { Chip } from '@mui/material';
import { SaleStatus } from '@/types';

const statusMap: Record<SaleStatus, { label: string; color: 'default' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning' }> = {
    SUBMITTED: { label: 'Submitted', color: 'default' },
    POSITION_VERIFICATION: { label: 'Verifying Position', color: 'info' },
    TRANSFERABILITY_REVIEW: { label: 'Transfer Review', color: 'info' },
    GP_CONTACTED: { label: 'GP Contacted', color: 'warning' },
    ROFR_WINDOW: { label: 'ROFR Window', color: 'warning' },
    INDICATIVE_VALUATION_SHARED: { label: 'Valuation Shared', color: 'primary' },
    INTEREST_COLLECTION: { label: 'Collecting Interest', color: 'primary' },
    BUYER_SELECTED: { label: 'Buyer Selected', color: 'success' },
    TRANSFER_DOCS: { label: 'Transfer Docs', color: 'success' },
    COMPLETED: { label: 'Completed', color: 'success' },
};

export default function StatusPill({ status }: { status: SaleStatus }) {
    const config = statusMap[status] || { label: status, color: 'default' };

    return (
        <Chip
            label={config.label}
            color={config.color}
            size="small"
            variant={config.color === 'default' ? 'outlined' : 'filled'}
            sx={{ fontWeight: 600 }}
        />
    );
}
