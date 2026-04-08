"use client";

import * as React from "react";

import { Calendar } from "@/components/ui/calendar";

export function DashboardCalendar() {
  const [date, setDate] = React.useState<Date | undefined>(new Date());

  return (
    <Calendar
      mode="single"
      selected={date}
      onSelect={setDate}
      className="w-full rounded-lg border-none p-0 [--cell-size:2.25rem]"
      captionLayout="dropdown"
    />
  );
}
