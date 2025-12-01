import React, { useState } from "react";
import HolidayForm from "./components/HolidayForm";
import HolidayList from "./components/HolidayList";
import { Holiday } from "./types/Holiday";
import { fetchHolidays } from "./api/holidayApi";

const App: React.FC = () => {
  const [holidays, setHolidays] = useState<Holiday[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (country: string) => {
    setError(null);
    try {
      const data = await fetchHolidays(country);
      setHolidays(data);
    } catch {
      setError("Failed to fetch holidays");
      setHolidays([]);
    }
  };

  return (
    <div>
      <h1>Public Holiday Tracker</h1>
      <HolidayForm onSearch={handleSearch} />
      {error && <div>{error}</div>}
      <HolidayList holidays={holidays} />
    </div>
  );
};

export default App;
