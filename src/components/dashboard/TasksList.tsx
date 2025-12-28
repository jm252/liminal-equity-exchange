import { Box, Card, CardContent, Typography, Button, Stack, Chip } from '@mui/material';
import AssignmentIcon from '@mui/icons-material/Assignment';
import { Task } from '@/types';

export default function TasksList({ tasks }: { tasks: Task[] }) {
    if (!tasks || tasks.length === 0) return null;

    return (
        <Box sx={{ mb: 4 }}>
            <Typography variant="h6" gutterBottom>
                Action Required
            </Typography>
            <Stack spacing={2}>
                {tasks.map((task) => (
                    <Card key={task.id} variant="outlined" sx={{ borderColor: 'warning.main', bgcolor: 'warning.light', bgOpacity: 0.1 }}>
                        <CardContent sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', p: 2, '&:last-child': { pb: 2 } }}>
                            <Box sx={{ display: 'flex', gap: 2 }}>
                                <AssignmentIcon color="warning" />
                                <Box>
                                    <Typography variant="subtitle1" fontWeight={600}>
                                        {task.title}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {task.description}
                                    </Typography>
                                </Box>
                            </Box>
                            <Button variant="contained" color="warning" size="small">
                                {task.ctaLabel}
                            </Button>
                        </CardContent>
                    </Card>
                ))}
            </Stack>
        </Box>
    );
}
