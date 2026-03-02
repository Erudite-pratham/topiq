"use client";

import { Label } from "@/components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { ReactNode } from "react";

interface Option {
  value: string;
  label: string;
}

interface Props {
  label: string;
  icon: ReactNode;
  value: string;
  onChange: (value: string) => void;
  options: Option[];
  placeholder: string;
}

export default function SelectField({
  label,
  icon,
  value,
  onChange,
  options,
  placeholder,
}: Props) {
  return (
    <div className="flex-1 space-y-2">
      <Label className="flex items-center gap-2 text-sm font-medium">
        {icon}
        {label}
      </Label>

      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="w-full">
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent className="max-h-60 overflow-y-auto">
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
