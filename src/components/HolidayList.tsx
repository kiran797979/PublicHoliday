import React from "react";
import { Holiday } from "../types/Holiday";

interface HolidayListProps {
  holidays: Holiday[];
}

const formatDate = (iso: string): string => {
  return new Date(iso).toLocaleDateString(undefined, {
    day: "numeric",
    month: "long",
  });
};

const HolidayList: React.FC<HolidayListProps> = ({ holidays }) => {
  return (
    <div id="holiday-list">
      {holidays.map((h) => (
        <div key={`${h.Date}-${h["Holiday Name"]}-${h.Type}`}>
          <div>{h["Holiday Name"]}</div>
          <div>{formatDate(h.Date)}</div>
          <div>{h.Type}</div>
        </div>
      ))}
    </div>
  );
};

export default HolidayList;

