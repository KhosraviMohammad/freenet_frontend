import { Typography, Box } from '@mui/material';

export default function CampaignGroupsPageHero() {
  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h3" component="h1" fontWeight="bold" color="text.primary" sx={{ mb: 1 }}>
        گروه‌های کمپین
      </Typography>
      <Typography variant="body1" color="text.secondary">
        مدیریت گروه‌های کمپین و تنظیمات آن‌ها.
      </Typography>
    </Box>
  );
}

