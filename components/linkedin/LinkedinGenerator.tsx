"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import { generateLinkedinTopics } from "@/lib/services/linkedin";
import LinkedinTopicsDisplay from "../linkedin/LinkedinTopicsDisplay";

export default function LinkedinGenerator() {
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [topicsData, setTopicsData] = useState<any>(null);

  const handleGenerate = async () => {
    if (!linkedinUrl.trim()) return;

    try {
      setLoading(true);
      const response = await generateLinkedinTopics(linkedinUrl);
      setTopicsData(response);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-4">
        <Input
          value={linkedinUrl}
          onChange={(e) => setLinkedinUrl(e.target.value)}
          placeholder="Enter LinkedIn Profile URL"
        />
        <Button onClick={handleGenerate} disabled={loading} className="gap-2">
          <Sparkles size={16} />
          {loading ? "Generating..." : "Generate Topics"}
        </Button>
      </div>

      {topicsData && <LinkedinTopicsDisplay topicsData={topicsData} />}
    </div>
  );
}
