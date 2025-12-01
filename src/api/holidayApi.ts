import axios from "axios";
import { Holiday } from "../types/Holiday";

export async function fetchCountries(): Promise<string[]> {
  const url = "https://holiday-tracker-backend.labs.crio.do/countries";
  const response = await axios.get<string[]>(url);
  return response.data;
}

export async function fetchHolidays(country: string): Promise<Holiday[]> {
  const url = `https://holiday-tracker-backend.labs.crio.do/holidays?country=${country}`;
  const response = await axios.get<Holiday[]>(url);
  return response.data;
}

