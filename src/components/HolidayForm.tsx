import React, { useEffect, useState } from "react";
import axios from "axios";

interface HolidayFormProps {
  onSearch: (country: string) => void;
}

const HolidayForm: React.FC<HolidayFormProps> = ({ onSearch }) => {
  const [countries, setCountries] = useState<string[]>([]);
  const [selectedCountry, setSelectedCountry] = useState<string>("");

  useEffect(() => {
    const loadCountries = async () => {
      const url = "https://holiday-tracker-backend.labs.crio.do/countries";
      try {
        const response = await axios.get<string[]>(url);
        setCountries(response?.data ?? []);
      } catch {
        setCountries([]);
      }
    };
    void loadCountries();
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSearch(selectedCountry);
  };

  return (
    <form id="holiday-form" onSubmit={handleSubmit}>
      <label htmlFor="country-select">Country</label>
      <select
        id="country-select"
        value={selectedCountry}
        onChange={(e) => setSelectedCountry(e.target.value)}
      >
        {countries.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      <button id="fetch-holidays" type="submit">Fetch Holidays</button>
    </form>
  );
};

export default HolidayForm;
