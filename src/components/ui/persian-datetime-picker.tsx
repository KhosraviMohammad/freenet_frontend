'use client';

import { useState, useEffect, useRef } from 'react';
import moment from 'moment-jalaali';
import { Input } from './input';
import { Label } from './label';
import { Calendar, Clock, ChevronRight, ChevronLeft } from 'lucide-react';
import { cn } from '@/lib/utils';

moment.loadPersian({ dialect: 'persian-modern' });

interface PersianDateTimePickerProps {
  id?: string;
  label?: string;
  value?: string; // ISO date string
  onChange?: (value: string) => void;
  required?: boolean;
  disabled?: boolean;
  placeholder?: string;
  showTime?: boolean;
}

const persianMonths = [
  'فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور',
  'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'
];

const persianWeekDays = ['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'];

export function PersianDateTimePicker({
  id,
  label,
  value,
  onChange,
  required = false,
  disabled = false,
  placeholder,
  showTime = true,
}: PersianDateTimePickerProps) {
  const [dateValue, setDateValue] = useState('');
  const [timeValue, setTimeValue] = useState('');
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(() => moment());
  const calendarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (value) {
      try {
        // Parse ISO date string and convert to Persian
        const m = moment(value);
        if (m.isValid()) {
          // Ensure we're working with Persian calendar
          const persianDate = m.format('jYYYY/jMM/jDD');
          setDateValue(persianDate);
          // Set current month to the Persian month of the date
          setCurrentMonth(m.clone());
          if (showTime) {
            setTimeValue(m.format('HH:mm'));
          } else {
            setTimeValue('');
          }
        } else {
          // Invalid date, set to today
          const today = moment();
          setDateValue(today.format('jYYYY/jMM/jDD'));
          setCurrentMonth(today);
          if (showTime) {
            setTimeValue(today.format('HH:mm'));
          } else {
            setTimeValue('');
          }
        }
      } catch {
        // Error parsing, set to today
        const today = moment();
        setDateValue(today.format('jYYYY/jMM/jDD'));
        setCurrentMonth(today);
        if (showTime) {
          setTimeValue(today.format('HH:mm'));
        } else {
          setTimeValue('');
        }
      }
    } else {
      // No value provided, show today but don't auto-update parent
      const today = moment();
      setDateValue(today.format('jYYYY/jMM/jDD'));
      setCurrentMonth(today);
      if (showTime) {
        setTimeValue(today.format('HH:mm'));
      } else {
        setTimeValue('');
      }
    }
  }, [value, showTime]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (calendarRef.current && !calendarRef.current.contains(event.target as Node)) {
        setIsCalendarOpen(false);
      }
    };

    if (isCalendarOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isCalendarOpen]);

  const getDaysInMonth = () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const days: (any | null)[] = [];
    const startOfMonth = currentMonth.clone().startOf('jMonth');
    const endOfMonth = currentMonth.clone().endOf('jMonth');
    const daysInMonth = endOfMonth.jDate();
    
    // Get first day of week (0 = Saturday, 1 = Sunday, etc.)
    const firstDayOfWeek = startOfMonth.day();
    const adjustedFirstDay = (firstDayOfWeek + 1) % 7; // Adjust for Persian week (Saturday = 0)
    
    // Add empty cells for days before month starts
    for (let i = 0; i < adjustedFirstDay; i++) {
      days.push(null);
    }
    
    // Add all days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(startOfMonth.clone().jDate(day));
    }
    
    return days;
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleDateSelect = (day: any): void => {
    if (!day) return;
    
    const selectedDate = day.clone();
    if (showTime && timeValue) {
      const [hours, minutes] = timeValue.split(':');
      selectedDate.hour(parseInt(hours) || 0).minute(parseInt(minutes) || 0);
    } else if (showTime) {
      const now = moment();
      selectedDate.hour(now.hour()).minute(now.minute());
    }
    
    setDateValue(selectedDate.format('jYYYY/jMM/jDD'));
    setCurrentMonth(selectedDate);
    setIsCalendarOpen(false);
    onChange?.(selectedDate.toISOString());
  };

  const handleTodayClick = () => {
    const today = moment();
    setDateValue(today.format('jYYYY/jMM/jDD'));
    setCurrentMonth(today);
    if (showTime) {
      setTimeValue(today.format('HH:mm'));
    }
    setIsCalendarOpen(false);
    onChange?.(today.toISOString());
  };

  const handleTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = e.target.value;
    setTimeValue(time);

    if (dateValue && dateValue.match(/^\d{4}\/\d{2}\/\d{2}$/)) {
      try {
        const m = moment(dateValue, 'jYYYY/jMM/jDD');
        if (m.isValid()) {
          if (time) {
            const [hours, minutes] = time.split(':');
            m.hour(parseInt(hours) || 0).minute(parseInt(minutes) || 0);
          } else {
            m.hour(0).minute(0);
          }
          const isoString = m.toISOString();
          onChange?.(isoString);
        }
      } catch {
        // Invalid time, don't update
      }
    } else if (time) {
      const today = moment();
      const [hours, minutes] = time.split(':');
      today.hour(parseInt(hours) || 0).minute(parseInt(minutes) || 0);
      setDateValue(today.format('jYYYY/jMM/jDD'));
      setCurrentMonth(today);
      onChange?.(today.toISOString());
    }
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentMonth(prev => {
      const newMonth = prev.clone();
      if (direction === 'prev') {
        newMonth.subtract(1, 'jMonth');
      } else {
        newMonth.add(1, 'jMonth');
      }
      return newMonth;
    });
  };

  const days = getDaysInMonth();
  const selectedDate = dateValue ? moment(dateValue, 'jYYYY/jMM/jDD') : null;
  const today = moment();

  return (
    <div className="space-y-2">
      {label && (
        <Label htmlFor={id} className="flex items-center gap-2">
          {label}
          {required && <span className="text-red-500">*</span>}
        </Label>
      )}
      <div className="flex gap-2">
        <div className="flex-1 relative" ref={calendarRef}>
          <div className="relative">
            <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none z-10" />
            <Input
              id={id}
              type="text"
              value={dateValue}
              readOnly
              onClick={() => !disabled && setIsCalendarOpen(!isCalendarOpen)}
              placeholder={placeholder || `${moment().format('jYYYY')}/۰۱/۰۱`}
              disabled={disabled}
              required={required}
              dir="rtl"
              className="pr-10 cursor-pointer"
            />
          </div>
          
          {isCalendarOpen && !disabled && (
            <div className="absolute z-50 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg p-4 w-80">
              {/* Calendar Header */}
              <div className="flex items-center justify-between mb-4">
                <button
                  type="button"
                  onClick={() => navigateMonth('prev')}
                  className="p-1 hover:bg-gray-100 rounded"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <div className="text-center font-semibold">
                  {persianMonths[currentMonth.jMonth()]} {currentMonth.format('jYYYY')}
                </div>
                <button
                  type="button"
                  onClick={() => navigateMonth('next')}
                  className="p-1 hover:bg-gray-100 rounded"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>

              {/* Week Days Header */}
              <div className="grid grid-cols-7 gap-1 mb-2">
                {persianWeekDays.map((day, index) => (
                  <div key={index} className="text-center text-xs font-semibold text-gray-600 py-1">
                    {day}
                  </div>
                ))}
              </div>

              {/* Calendar Days */}
              <div className="grid grid-cols-7 gap-1">
                {days.map((day, index) => {
                  if (!day) {
                    return <div key={`empty-${index}`} className="aspect-square" />;
                  }
                  
                  const isToday = day.format('jYYYY/jMM/jDD') === today.format('jYYYY/jMM/jDD');
                  const isSelected = selectedDate && day.format('jYYYY/jMM/jDD') === selectedDate.format('jYYYY/jMM/jDD');
                  const isCurrentMonth = day.jMonth() === currentMonth.jMonth();
                  
                  return (
                    <button
                      key={index}
                      type="button"
                      onClick={() => handleDateSelect(day)}
                      className={cn(
                        "aspect-square text-sm rounded-md transition-colors",
                        !isCurrentMonth && "text-gray-300",
                        isCurrentMonth && !isSelected && !isToday && "hover:bg-gray-100",
                        isToday && !isSelected && "bg-blue-50 text-blue-600 font-semibold",
                        isSelected && "bg-blue-600 text-white font-semibold"
                      )}
                    >
                      {day.jDate()}
                    </button>
                  );
                })}
              </div>

              {/* Today Button */}
              <div className="mt-4 pt-4 border-t">
                <button
                  type="button"
                  onClick={handleTodayClick}
                  className="w-full px-3 py-2 text-sm bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-md font-medium"
                >
                  امروز
                </button>
              </div>
            </div>
          )}
        </div>
        
        {showTime && (
          <div className="w-32 relative">
            <Clock className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            <Input
              type="time"
              value={timeValue}
              onChange={handleTimeChange}
              placeholder="۱۲:۰۰"
              disabled={disabled}
              className="pr-10"
            />
          </div>
        )}
      </div>
      <p className="text-xs text-gray-500">فرمت: سال/ماه/روز {showTime && '(ساعت:دقیقه)'}</p>
    </div>
  );
}
