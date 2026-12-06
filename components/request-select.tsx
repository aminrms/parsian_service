"use client";

import { useState, useSyncExternalStore } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

type Props = {
  id: string;
  name: string;
  options: readonly string[];
  defaultValue?: string;
  required?: boolean;
};

const subscribe = () => () => {};

export function RequestSelect({ id, name, options, defaultValue = "", required }: Props) {
  const enhanced = useSyncExternalStore(subscribe, () => true, () => false);
  const [invalid, setInvalid] = useState(false);
  if (!enhanced) {
    return (
      <select id={id} name={name} data-slot="native-select" defaultValue={defaultValue} required={required}>
        <option value="" disabled>انتخاب کنید</option>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    );
  }

  return (
    <div onInvalid={(event) => {
      event.preventDefault();
      setInvalid(true);
      event.currentTarget.querySelector("button")?.focus();
    }}>
      <Select name={name} defaultValue={defaultValue || undefined} onValueChange={() => setInvalid(false)} required={required} dir="rtl">
        <SelectTrigger id={id} aria-invalid={invalid || undefined} aria-describedby={invalid ? `${id}-error` : undefined}>
          <SelectValue placeholder="انتخاب کنید" />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => <SelectItem key={option} value={option}>{option}</SelectItem>)}
        </SelectContent>
      </Select>
      {invalid && <p className="field-error" id={`${id}-error`} role="alert">لطفاً یک گزینه انتخاب کنید.</p>}
    </div>
  );
}
