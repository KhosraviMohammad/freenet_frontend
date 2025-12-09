"use client";

import { useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  CircularProgress,
  Typography,
  IconButton,
  Divider,
  Alert,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { CreditCard } from "lucide-react";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { closePaymentCampaignDialog } from "@/store/actions";
import {
  useGetCampaignQuery,
  useCalcCampaignPriceQuery,
  useCreatePaymentMutation,
} from "@/store/api/campaigns";
import { useGetAdminProvidersDetailQuery, useGetSelfProvidersDetailQuery } from "@/store/api/userManagement";
import { useGetSelfUserBalanceQuery, useGetUserBalanceQuery } from "@/store/api/wallet";
import { toast } from "sonner";
import { getReadableError } from "@/utils/errors/appErrors";
import { SYSTEM_ERRORS } from "@/utils/errors/registry";
import { usePermissions } from "@/hooks/usePermissions";

// Format currency helper
const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat("fa-IR", {
    style: "currency",
    currency: "IRR",
    minimumFractionDigits: 0,
  }).format(amount);
};

export default function CampaignPaymentDialog() {
  const dispatch = useAppDispatch();
  const { paymentDialogOpen, selectedCampaign } = useAppSelector(
    (state) => state.campaigns
  );
  const { user_id } = useAppSelector((state) => state.auth);

  const permission = usePermissions();
  const isContentProvider = permission?.role === "CONTENT_PROVIDER";

  const { data: campaign, isLoading: isLoadingCampaign } = useGetCampaignQuery(
    selectedCampaign || "",
    {
      skip: !selectedCampaign,
    }
  );

  const {
    data: priceData,
    isLoading: isLoadingPrice,
    error: priceError,
  } = useCalcCampaignPriceQuery(selectedCampaign || "", {
    skip: !selectedCampaign || !paymentDialogOpen,
  });

  // Fetch supplier details to get nationalCode
  const {
    data: supplier,
    isLoading: isLoadingSupplier,
    error: supplierError,
  } = useGetAdminProvidersDetailQuery(campaign?.suplayerId || "", {
    skip: !campaign?.suplayerId || !paymentDialogOpen,
  });

  // Fetch wallet balance using nationalCode from supplier
  const {
    data: balanceData,
    isLoading: isLoadingBalance,
    error: balanceError,
  } = useGetUserBalanceQuery(supplier?.user?.national_code || "", {
    skip: !supplier?.user?.national_code || !paymentDialogOpen || isContentProvider,
  });

  const {
    data: selfBalanceData,
    isLoading: isLoadingSelfBalance,
    error: selfBalanceError,
  } = useGetSelfUserBalanceQuery(undefined, {
    skip: !paymentDialogOpen || !isContentProvider,
  });

  // const {data: providerData} = useGetSelfProvidersDetailQuery(
  //   undefined, {
  //     skip: !isContentProvider
  //   }
  // )


  const [createPayment, { isLoading: isPaying }] = useCreatePaymentMutation();

  const handleClose = () => {
    dispatch(closePaymentCampaignDialog());
  };

  const handlePayment = async () => {
    if (!selectedCampaign || !priceData) return;

    try {
      await createPayment({
        campaignId: selectedCampaign,
        amount: priceData.totalPrice,
        nationalCode: supplier?.user?.national_code || "",
      }).unwrap();

      toast.success("پرداخت با موفقیت انجام شد");
      handleClose();
    } catch (error) {
      const errorMessage = getReadableError(error);
      toast.error(errorMessage || SYSTEM_ERRORS.UNKNOWN.message);
    }
  };

  const isLoading =
    isLoadingCampaign ||
    isLoadingPrice ||
    isLoadingSupplier ||
    isLoadingSelfBalance ||
    isLoadingBalance;
  const totalPrice = priceData?.totalPrice || 0;
  const userBalance = balanceData?.balance || selfBalanceData?.balance || 0;

  // Don't render if dialog is not open or no campaign is selected
  if (!paymentDialogOpen || !selectedCampaign) {
    return null;
  }

  return (
    <Dialog
      open={paymentDialogOpen}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 2,
        },
      }}
    >
      <DialogTitle
        sx={{
          pb: 2,
          borderBottom: 1,
          borderColor: "divider",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <CreditCard size={24} />
          <Typography component="span" variant="h6" fontWeight="bold">
            پرداخت کمپین
          </Typography>
        </Box>
        <IconButton
          onClick={handleClose}
          size="small"
          sx={{
            color: "text.secondary",
            "&:hover": {
              bgcolor: "action.hover",
            },
          }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ pt: 3 }}>
        {isLoading ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
            <CircularProgress size={32} />
          </Box>
        ) : priceError || supplierError || balanceError ? (
          <Alert severity="error">
            {priceError
              ? "خطا در محاسبه قیمت کمپین. لطفاً دوباره تلاش کنید."
              : supplierError
              ? "خطا در دریافت اطلاعات ساپلایر. لطفاً دوباره تلاش کنید."
              : "خطا در دریافت موجودی. لطفاً دوباره تلاش کنید."}
          </Alert>
        ) : campaign && priceData && supplier ? (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
            <Box>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                کمپین:
              </Typography>
              <Typography variant="body1" fontWeight="medium">
                {campaign.title || "بدون عنوان"}
              </Typography>
            </Box>

            <Divider />

            <Box>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                نام ساپلایر:
              </Typography>
              <Typography variant="body1" fontWeight="medium">
                {supplier?.user?.name && supplier?.user?.family
                  ? `${supplier.user.name} ${supplier.user.family}`
                  : supplier?.user?.name ||
                    supplier?.representative_name ||
                    "ساپلایر"}
              </Typography>
            </Box>

            <Divider />

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                p: 2,
                bgcolor: "grey.50",
                borderRadius: 1,
              }}
            >
              <Typography variant="body2" color="text.secondary">
                موجودی:
              </Typography>
              <Typography
                variant="h6"
                fontWeight="bold"
                color={
                  userBalance >= totalPrice ? "success.main" : "error.main"
                }
              >
                {formatCurrency(userBalance)}
              </Typography>
            </Box>

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                p: 2,
                bgcolor: "rgba(128, 0, 32, 0.1)",
                borderRadius: 1,
              }}
            >
              <Typography variant="body2" color="text.secondary">
                مبلغ قابل کسر:
              </Typography>
              <Typography variant="h6" fontWeight="bold" color="primary.main">
                {formatCurrency(totalPrice)}
              </Typography>
            </Box>

            {userBalance < totalPrice && (
              <Alert severity="warning">
                موجودی شما کافی نیست. لطفاً موجودی خود را افزایش دهید.
              </Alert>
            )}
          </Box>
        ) : null}
      </DialogContent>

      <DialogActions
        sx={{
          px: 3,
          py: 2,
          borderTop: 1,
          borderColor: "divider",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <Button
          onClick={handleClose}
          variant="outlined"
          disabled={isPaying}
          sx={{
            color: "#800020",
            borderColor: "#800020",
            "&:hover": {
              borderColor: "#600010",
              bgcolor: "rgba(128, 0, 32, 0.05)",
            },
          }}
        >
          انصراف
        </Button>
        {priceData && (
          <Button
            onClick={handlePayment}
            variant="contained"
            disabled={isPaying || isLoading || userBalance < totalPrice}
            startIcon={
              isPaying ? (
                <CircularProgress size={16} color="inherit" />
              ) : (
                <CreditCard size={18} />
              )
            }
            sx={{
              bgcolor: "#800020",
              "&:hover": {
                bgcolor: "#600010",
              },
            }}
          >
            {isPaying ? "در حال پرداخت..." : "پرداخت"}
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
}
