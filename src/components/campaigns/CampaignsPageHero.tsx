import { Typography, Box } from '@mui/material';

export default function CampaignsPageHero() {
  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h3" component="h1" fontWeight="bold" color="text.primary" sx={{ mb: 1 }}>
        کمپین‌ها
      </Typography>
      <Typography variant="body1" color="text.secondary">
        مدیریت کمپین‌ها و تنظیمات آن‌ها.
      </Typography>
    </Box>
  );
}

