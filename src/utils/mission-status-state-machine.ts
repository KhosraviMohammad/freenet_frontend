import { MissionStatus } from '@/interfaces';
import { getValidStatusTransitions as getValidStatusTransitionsFromConstants } from '@/constants/missionStatus';

/**
 * State machine for mission status transitions
 * Returns array of valid statuses that can be transitioned to from the current status
 * @deprecated Use getValidStatusTransitions from @/constants/missionStatus instead
 */
export function getValidStatusTransitions(currentStatus: MissionStatus): MissionStatus[] {
  return getValidStatusTransitionsFromConstants(currentStatus);
}

/**
 * Check if a status transition is valid
 * @deprecated Use isValidStatusTransition from @/constants/missionStatus instead
 */
export function isValidStatusTransition(
  currentStatus: MissionStatus,
  newStatus: MissionStatus
): boolean {
  const { isValidStatusTransition: isValidFromConstants } = require('@/constants/missionStatus');
  return isValidFromConstants(currentStatus, newStatus);
}

/**
 * Get status transition requirements
 */
export function getStatusTransitionRequirements(
  currentStatus: MissionStatus,
  newStatus: MissionStatus
): {
  requiresPointId: boolean;
  requiresSuplayerId: boolean;
  blockedByCampaign: boolean;
} {
  return {
    requiresPointId: currentStatus === 'CHECKING' && newStatus === 'CHECKED',
    requiresSuplayerId: currentStatus === 'CHECKING' && newStatus === 'CHECKED',
    blockedByCampaign: false, // این چک در backend انجام می‌شود
  };
}

/**
 * Get human-readable status transition reason
 */
export function getStatusTransitionReason(
  currentStatus: MissionStatus,
  newStatus: MissionStatus
): string | null {
  if (currentStatus === 'PENDING' && newStatus === 'CHECKING') {
    return 'ماموریت در حال بررسی قرار گرفت';
  }
  if (currentStatus === 'PENDING' && newStatus === 'CHECKING_PAUSED') {
    return 'بررسی ماموریت متوقف شد';
  }
  if (currentStatus === 'PENDING' && newStatus === 'CANCELLED') {
    return 'ماموریت لغو شد';
  }
  if (currentStatus === 'CHECKING' && newStatus === 'CHECKING_PAUSED') {
    return 'بررسی متوقف شد';
  }
  if (currentStatus === 'CHECKING' && newStatus === 'CHECKED') {
    return 'ماموریت بررسی و تایید شد';
  }
  if (currentStatus === 'CHECKING' && newStatus === 'CANCELLED') {
    return 'ماموریت در حال بررسی لغو شد';
  }
  if (currentStatus === 'CHECKING_PAUSED' && newStatus === 'CHECKING') {
    return 'ادامه بررسی';
  }
  if (currentStatus === 'CHECKING_PAUSED' && newStatus === 'PENDING') {
    return 'بازگشت به وضعیت انتظار';
  }
  if (currentStatus === 'CHECKING_PAUSED' && newStatus === 'CANCELLED') {
    return 'ماموریت لغو شد';
  }
  if (currentStatus === 'CHECKED' && newStatus === 'PAUSED') {
    return 'ماموریت متوقف شد';
  }
  if (currentStatus === 'CHECKED' && newStatus === 'CANCELLED') {
    return 'ماموریت بررسی شده لغو شد';
  }
  if (currentStatus === 'CHECKED' && newStatus === 'COMPLETED') {
    return 'ماموریت تکمیل شد';
  }
  if (currentStatus === 'PAUSED' && newStatus === 'CHECKED') {
    return 'ماموریت مجدداً فعال شد';
  }
  if (currentStatus === 'PAUSED' && newStatus === 'CANCELLED') {
    return 'ماموریت متوقف شده لغو شد';
  }
  if (currentStatus === 'PAUSED' && newStatus === 'COMPLETED') {
    return 'ماموریت تکمیل شد';
  }
  return null;
}

