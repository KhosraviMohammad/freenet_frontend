"use client";

import React, { useEffect, useRef, useState } from "react";
import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import moment from "moment-jalaali";
import { Box, Typography } from "@mui/material";
import "react-multi-date-picker/styles/colors/teal.css";

interface PersianDatePickerProps {
  label?: string;
  value?: string | null; // ISO date string (YYYY-MM-DD)
  onChange?: (value: string) => void; // Returns ISO date string (YYYY-MM-DD)
  required?: boolean;
  disabled?: boolean;
  placeholder?: string;
  error?: boolean;
  helperText?: string;
  containerRef?: React.RefObject<HTMLDivElement>;
}

export default function PersianDatePicker({
  label,
  value = null,
  onChange = () => {},
  required = false,
  disabled = false,
  placeholder = "تاریخ را انتخاب کنید",
  error = false,
  helperText,
}: PersianDatePickerProps) {
  const [dateValue, setDateValue] = useState<string | null>(null);
  const portalTarget = useRef<HTMLDivElement>(null);
  //   useEffect(() => {
  //     const portalDiv = document.createElement("div");

  //     /**
  //      * This ID is optional and has been added
  //      * to better recognize it in the DOM tree.
  //      */
  //     portalDiv.id = "myPortalDiv";

  //     document.body.appendChild(portalDiv);

  //     setPortalTaget(portalDiv);

  //     return () => document.body.removeChild(portalDiv);
  //   }, []);
  useEffect(() => {
    const jalaliDate = moment(value, "YYYY-MM-DD").format("jYYYY/jM/jD");

    // const jy = m.jYear();
    // const jm = m.jMonth() + 1; // jMonth از 0 شروع میشه
    // const jd = m.jDate();
    // console.log("m", f`${jy}/${jm}/${jd}`)

    setDateValue(jalaliDate);
  }, [value]);

  const handleChange = (date: any) => {
    if (!date) {
      setDateValue(null);
      onChange("");
      return;
    }
    // Convert Persian date to ISO date string
    const gregorianDate = date.toDate(); // Convert to Date (Gregorian)
    const formatted = moment(gregorianDate).format("YYYY-MM-DD"); // "YYYY-MM-DD"

    const jalaliDate = moment(formatted, "YYYY-MM-DD").format("jYYYY/jM/jD");
    setDateValue(jalaliDate);
    onChange(formatted);
  };

  return (
    <Box sx={{ width: "100%" }}>
      {label && (
        <Typography
          component="label"
          variant="body2"
          sx={{
            mb: 0.5,
            fontWeight: 400,
            color: "rgba(0, 0, 0, 0.6)",
            fontSize: "0.875rem",
            lineHeight: "1.4375em",
            display: "block",
          }}
        >
          {label}
          {required && (
            <span style={{ color: "#d32f2f", marginRight: "4px" }}>*</span>
          )}
        </Typography>
      )}
      <Box
        ref={portalTarget}
        sx={{
          position: "relative",
          "& .rmdp-wrapper": {
            width: "100%",
          },
          "& .rmdp-container": {
            width: "100%",
          },
          "& .rmdp-input": {
            width: "100%",
            height: "40px", // MUI small size height
            padding: "8.5px 14px", // MUI TextField padding
            border: error
              ? "1px solid #d32f2f"
              : "1px solid rgba(0, 0, 0, 0.23)",
            borderRadius: "4px",
            fontSize: "0.875rem", // MUI body2 font size
            fontFamily: "inherit",
            lineHeight: "1.4375em",
            color: "rgba(0, 0, 0, 0.87)",
            backgroundColor: "transparent",
            direction: "rtl",
            textAlign: "right",
            boxSizing: "border-box",
            transition: "border-color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms",
            "&::placeholder": {
              color: "rgba(0, 0, 0, 0.6)",
              opacity: 1,
            },
            "&:hover": {
              border: error
                ? "1px solid #d32f2f"
                : "1px solid rgba(0, 0, 0, 0.87)",
            },
            "&:focus": {
              border: error ? "2px solid #d32f2f" : "2px solid #1976d2",
              outline: "none",
              padding: "7.5px 13px", // Adjust padding when focused (border becomes 2px)
            },
            "&:disabled": {
              backgroundColor: "rgba(0, 0, 0, 0.06)",
              cursor: "not-allowed",
              color: "rgba(0, 0, 0, 0.38)",
              border: "1px solid rgba(0, 0, 0, 0.06)",
            },
          },
          "& .rmdp-input-container": {
            width: "100%",
          },
        }}
      >
        <DatePicker
          value={dateValue}
          placeholder={placeholder}
          onChange={handleChange}
          calendar={persian}
          locale={persian_fa}
          disabled={disabled}
        //   portal
          style={{
            zIndex: 1000,
          }}
        />
      </Box>
      {helperText && (
        <Typography
          variant="caption"
          sx={{
            mt: 0.75,
            ml: 1.75,
            display: "block",
            color: error ? "#d32f2f" : "rgba(0, 0, 0, 0.6)",
            fontSize: "0.75rem",
            lineHeight: "1.66",
          }}
        >
          {helperText}
        </Typography>
      )}
    </Box>
  );
}
