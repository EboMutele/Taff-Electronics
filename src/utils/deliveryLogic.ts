import { format, addHours, addDays, nextMonday, setHours, setMinutes, isBefore, isAfter, getDay, startOfDay } from 'date-fns';

export interface DeliveryEstimate {
  timeline: string;
  logic: string;
  isSameDay: boolean;
  expectedDate: Date;
  countdown?: string;
}

export const CUTOFF_HOUR = 15;
export const CUTOFF_MINUTE = 30;

export function getDeliveryEstimate(location: 'NAIROBI' | 'OUTSIDE', now: Date): DeliveryEstimate {
  const dayOfWeek = getDay(now); // 0 (Sun) to 6 (Sat)
  const cutoff = setMinutes(setHours(startOfDay(now), CUTOFF_HOUR), CUTOFF_MINUTE);
  const isBeforeCutoff = isBefore(now, cutoff);

  // Nairobi Logic
  if (location === 'NAIROBI') {
    // Mon - Sat before 3:30 PM
    if (dayOfWeek >= 1 && dayOfWeek <= 6 && isBeforeCutoff) {
      return {
        timeline: 'Same Day Delivery',
        logic: 'Order flagged for Immediate Dispatch. Courier to deliver before 9:00 PM.',
        isSameDay: true,
        expectedDate: now
      };
    }

    // Mon - Fri after 3:30 PM
    if (dayOfWeek >= 1 && dayOfWeek <= 5 && !isBeforeCutoff) {
      return {
        timeline: 'Next Business Day',
        logic: 'Order dispatched tomorrow morning.',
        isSameDay: false,
        expectedDate: addDays(now, 1)
      };
    }

    // Saturday after 3:30 PM or Sunday anytime
    if ((dayOfWeek === 6 && !isBeforeCutoff) || dayOfWeek === 0) {
      return {
        timeline: 'Monday Delivery',
        logic: 'Processing starts Monday 8:00 AM.',
        isSameDay: false,
        expectedDate: nextMonday(now)
      };
    }
  }

  // Outside Nairobi Logic
  if (location === 'OUTSIDE') {
    // Mon - Sat before 3:30 PM
    if (dayOfWeek >= 1 && dayOfWeek <= 6 && isBeforeCutoff) {
      return {
        timeline: 'Expected 2-3 Days',
        logic: 'Sent out tomorrow. Delivery 1 to 2 days after dispatch.',
        isSameDay: false,
        expectedDate: addDays(now, 3)
      };
    }

    // Mon - Fri after 3:30 PM
    if (dayOfWeek >= 1 && dayOfWeek <= 5 && !isBeforeCutoff) {
      return {
        timeline: 'Expected 3-4 Days',
        logic: 'Sent out in 2 days. Delivery 1 to 2 days after dispatch.',
        isSameDay: false,
        expectedDate: addDays(now, 4)
      };
    }

    // Sunday logic
    if (dayOfWeek === 0) {
      return {
        timeline: 'Expected 3 Days',
        logic: 'Sent out Monday. Delivery Tue or Wed.',
        isSameDay: false,
        expectedDate: addDays(nextMonday(now), 2)
      };
    }
    
    // Sat after 3:30 PM
    if (dayOfWeek === 6 && !isBeforeCutoff) {
        return {
          timeline: 'Expected 3-4 Days',
          logic: 'Sent out Monday. Delivery Tue or Wed.',
          isSameDay: false,
          expectedDate: addDays(nextMonday(now), 2)
        };
      }
  }

  // Fallback
  return {
    timeline: 'Standard Delivery',
    logic: 'Processing initiated.',
    isSameDay: false,
    expectedDate: addDays(now, 2)
  };
}
