import { MissionStatus } from '@/interfaces';

/**
 * State machine for mission status transitions
 * Returns array of valid statuses that can be transitioned to from the current status
 */
export function getValidStatusTransitions(currentStatus: MissionStatus): MissionStatus[] {
  const transitions: Record<MissionStatus, MissionStatus[]> = {
    PENDING: ['CHECKED', 'CANCELLED'],
    CHECKED: ['PENDING', 'CHECKPAUSED', 'CANCELLED'],
    CHECKPAUSED: ['PENDING', 'CHECKED', 'CANCELLED'],
    ACTIVE: ['PAUSED', 'COMPLETED', 'CANCELLED'],
    UPDATABLE: ['ACTIVE', 'CANCELLED'],
    PAUSED: ['ACTIVE', 'CANCELLED'],
    COMPLETED: [], // Final state - no transitions allowed
    CANCELLED: [], // Final state - no transitions allowed
  };

  return transitions[currentStatus] || [];
}

/**
 * Check if a status transition is valid
 */
export function isValidStatusTransition(
  currentStatus: MissionStatus,
  newStatus: MissionStatus
): boolean {
  const validTransitions = getValidStatusTransitions(currentStatus);
  return validTransitions.includes(newStatus);
}

/**
 * Get status transition requirements
 */
export function getStatusTransitionRequirements(
  currentStatus: MissionStatus,
  newStatus: MissionStatus
): {
  requiresPointId: boolean;
  blockedByCampaign: boolean;
} {
  return {
    requiresPointId: currentStatus === 'PENDING' && newStatus === 'CHECKED',
    blockedByCampaign: currentStatus === 'CHECKED' && newStatus !== 'CHECKED',
  };
}

/**
 * Get human-readable status transition reason
 */
export function getStatusTransitionReason(
  currentStatus: MissionStatus,
  newStatus: MissionStatus
): string | null {
  if (currentStatus === 'PENDING' && newStatus === 'CHECKED') {
    return 'ماموریت بررسی و تایید شد';
  }
  if (currentStatus === 'PENDING' && newStatus === 'CANCELLED') {
    return 'ماموریت لغو شد';
  }
  if (currentStatus === 'CHECKED' && newStatus === 'PENDING') {
    return 'بازگشت به وضعیت انتظار';
  }
  if (currentStatus === 'CHECKED' && newStatus === 'CHECKPAUSED') {
    return 'بررسی متوقف شد';
  }
  if (currentStatus === 'CHECKED' && newStatus === 'CANCELLED') {
    return 'ماموریت بررسی شده لغو شد';
  }
  if (currentStatus === 'CHECKPAUSED' && newStatus === 'PENDING') {
    return 'بازگشت به وضعیت انتظار';
  }
  if (currentStatus === 'CHECKPAUSED' && newStatus === 'CHECKED') {
    return 'ادامه بررسی';
  }
  if (currentStatus === 'CHECKPAUSED' && newStatus === 'CANCELLED') {
    return 'ماموریت لغو شد';
  }
  if (currentStatus === 'ACTIVE' && newStatus === 'PAUSED') {
    return 'ماموریت موقتاً متوقف شد';
  }
  if (currentStatus === 'ACTIVE' && newStatus === 'COMPLETED') {
    return 'ماموریت تکمیل شد';
  }
  if (currentStatus === 'ACTIVE' && newStatus === 'CANCELLED') {
    return 'ماموریت فعال لغو شد';
  }
  if (currentStatus === 'UPDATABLE' && newStatus === 'ACTIVE') {
    return 'ماموریت پس از بروزرسانی فعال شد';
  }
  if (currentStatus === 'UPDATABLE' && newStatus === 'CANCELLED') {
    return 'ماموریت لغو شد';
  }
  if (currentStatus === 'PAUSED' && newStatus === 'ACTIVE') {
    return 'ماموریت مجدداً فعال شد';
  }
  if (currentStatus === 'PAUSED' && newStatus === 'CANCELLED') {
    return 'ماموریت متوقف شده لغو شد';
  }
  return null;
}

