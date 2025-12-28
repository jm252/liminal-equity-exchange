import { Box, Typography, List, ListItem, ListItemAvatar, ListItemText, Avatar, Paper } from '@mui/material';
import InfoIcon from '@mui/icons-material/Info';
import DescriptionIcon from '@mui/icons-material/Description';
import EmailIcon from '@mui/icons-material/Email';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { SaleUpdate } from '@/types';
import { format } from 'date-fns';

const iconMap = {
    STATUS_CHANGE: <CheckCircleIcon />,
    NOTE: <InfoIcon />,
    DOC_REQUEST: <DescriptionIcon />,
    GP_RESPONSE: <EmailIcon />
};

export default function UpdatesFeed({ updates }: { updates: SaleUpdate[] }) {
    if (!updates || updates.length === 0) return null;

    return (
        <Paper variant="outlined" sx={{ p: 0 }}>
            <Box sx={{ p: 2, borderBottom: '1px solid', borderColor: 'divider', bgcolor: 'background.default' }}>
                <Typography variant="subtitle2" fontWeight={600}>
                    ACTIVITY LOG
                </Typography>
            </Box>
            <List sx={{ maxHeight: 400, overflow: 'auto' }}>
                {updates.map((update) => (
                    <ListItem key={update.id} alignItems="flex-start" sx={{ '&:not(:last-child)': { borderBottom: '1px solid', borderColor: 'divider' } }}>
                        <ListItemAvatar>
                            <Avatar sx={{ bgcolor: 'background.default', color: 'primary.main' }}>
                                {iconMap[update.type] || <InfoIcon />}
                            </Avatar>
                        </ListItemAvatar>
                        <ListItemText
                            primary={
                                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <Typography variant="subtitle2" fontWeight={600}>{update.title}</Typography>
                                    <Typography variant="caption" color="text.secondary">{format(new Date(update.timestamp), 'MMM d, h:mm a')}</Typography>
                                </Box>
                            }
                            secondary={
                                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                                    {update.message}
                                </Typography>
                            }
                        />
                    </ListItem>
                ))}
            </List>
        </Paper>
    );
}
