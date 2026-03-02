"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Card } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import { Topic } from "./TrendingSection";
import SelectedTopicDetails from "./SelectedTopicDetails";

interface Props {
  topics: Topic[];
  selectedTopic: Topic | null;
  onSelect: (topic: Topic | null) => void;
}

export default function TrendingTopicsList({
  topics,
  selectedTopic,
  onSelect,
}: Props) {
  return (
    <>
      {/* Trending Cards */}
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-semibold">
            Top {topics.length} Trending Topics
          </h2>
          <p className="text-sm text-muted-foreground">
            Click on a topic to see details and create content
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {topics.map((topic) => {
            const isSelected = selectedTopic?.title === topic.title;

            return (
              <Card
                key={topic.title}
                onClick={() => onSelect(topic)}
                className={`p-6 cursor-pointer transition-all ${
                  isSelected
                    ? "border-black shadow-md ring-1 ring-black"
                    : "hover:shadow-sm"
                }`}
              >
                <div className="flex justify-between">
                  <h3 className="font-semibold">{topic.title}</h3>
                  {isSelected && <CheckCircle size={18} />}
                </div>

                <div className="text-sm space-y-2">
                  <div className="flex justify-between">
                    <span>Search Volume</span>
                    <span>{topic.searchVolume}</span>
                  </div>
                  <div className="flex justify-between text-green-600 font-medium">
                    <span>Increase</span>
                    <span>{topic.increase}</span>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Modal Popup */}
      <Dialog
        open={!!selectedTopic}
        onOpenChange={(open) => {
          if (!open) onSelect(null);
        }}
      >
        <DialogContent className="min-w-5xl">
          <DialogHeader>
            <DialogTitle>Trending Topic Details</DialogTitle>
          </DialogHeader>

          {selectedTopic && <SelectedTopicDetails topic={selectedTopic} />}
        </DialogContent>
      </Dialog>
    </>
  );
}
