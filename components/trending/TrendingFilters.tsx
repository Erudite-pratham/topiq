"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Search, Grid3X3, Globe, Clock } from "lucide-react";

import SelectField from "@/components/common/SelectField";
import { categories, geoLocations, timeRanges } from "@/constants/trending";

interface Props {
  onSearch: (filters: { category: string; geo: string; time: string }) => void;
  loading: boolean;
}

export default function TrendingFilters({ onSearch, loading }: Props) {
  const [category, setCategory] = useState("0");
  const [geo, setGeo] = useState("US");
  const [time, setTime] = useState("24");

  const handleSearch = () => {
    onSearch({ category, geo, time });
  };

  return (
    <Card>
      <CardContent className="space-y-6">
        <h2 className="text-lg font-semibold">
          Select Trending Topics Filters
        </h2>

        <div className="flex flex-col lg:flex-row gap-6">
          <SelectField
            label="Category"
            icon={<Grid3X3 size={16} />}
            value={category}
            onChange={setCategory}
            placeholder="All Categories"
            options={categories.map((cat) => ({
              value: cat.id,
              label: cat.name,
            }))}
          />

          <SelectField
            label="Location"
            icon={<Globe size={16} />}
            value={geo}
            onChange={setGeo}
            placeholder="United States"
            options={geoLocations.map((loc) => ({
              value: loc.code,
              label: loc.name,
            }))}
          />

          <SelectField
            label="Time Range"
            icon={<Clock size={16} />}
            value={time}
            onChange={setTime}
            placeholder="Past 24 Hours"
            options={timeRanges.map((range) => ({
              value: range.value,
              label: range.label,
            }))}
          />
        </div>

        <Button onClick={handleSearch} disabled={loading} className="gap-2">
          <Search size={16} />
          {loading ? "Loading..." : "Find Trending Topics"}
        </Button>
      </CardContent>
    </Card>
  );
}
