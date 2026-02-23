import type { Job } from "../types/Job";
import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { useEffect, useState } from "react";

interface Props {
  job: Job;
  onDelete: (id: string) => void;
  onEdit: (job: Job) => void;
}

export const JobCard = ({ job, onDelete, onEdit }: Props) => {
  const { attributes, listeners, setNodeRef, transform } =
    useDraggable({
      id: job.id,
    });

  const style = {
    transform: CSS.Translate.toString(transform),
  };

  const getInterviewCountdown = () => {
    if (!job.interviewTime) return null;

    const now = new Date();
    const interviewDate = new Date(job.interviewTime);

    const diffMs = interviewDate.getTime() - now.getTime();

    if (diffMs <= 0) {
        return { text: "❌ Interview Passed", color: "bg-red-500" };
    }

    const minutes = Math.floor(diffMs / (1000 * 60));
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) {
        return {
        text: `⏳ In ${days} day${days > 1 ? "s" : ""}`,
        color: "bg-blue-500",
        };
    }

    if (hours > 0) {
        const remainingMinutes = minutes % 60;
        return {
        text: `⏳ In ${hours}h ${remainingMinutes}m`,
        color: "bg-yellow-500",
        };
    }

    if (minutes > 0) {
        return {
        text: `🔥 In ${minutes}m`,
        color: "bg-orange-500",
        };
    }

    return {
        text: "🔥 Starting Now",
        color: "bg-orange-600",
    };
    };

    const [, forceUpdate] = useState(0);
        useEffect(() => {
        const interval = setInterval(() => {
            forceUpdate((prev) => prev + 1);
        }, 60000); // refresh every minute

        return () => clearInterval(interval);
        }, []);

    const [, setTick] = useState(0);
        useEffect(() => {
        const interval = setInterval(() => {
            setTick((prev) => prev + 1);
        }, 60000); // every 1 minute

        return () => clearInterval(interval);
        }, []);

    const getCurrencySymbol = (currency?: string) => {
        switch (currency) {
            case "EUR":
            return "€";
            case "GBP":
            return "£";
            case "PHP":
            return "₱";
            default:
            return "$";
        }
        };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm 
hover:shadow-md transition-shadow duration-200 transition-transform duration-150 ease-out">
      <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-100">
        {job.company}
        {job.status === "Interviewing" && job.interviewTime && (
            (() => {
                const countdown = getInterviewCountdown();
                if (!countdown) return null;

                return (
                <span
                    className={`inline-block text-white text-xs px-2 py-1 rounded-full mt-2 ${countdown.color}`}
                >
                    {countdown.text}
                </span>
                );
            })()
            )}
        {job.status === "Interviewing" && job.interviewTime && (
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {new Date(job.interviewTime).toLocaleString()}
            </p>
            )}
      </h3>

      <p className="text-sm text-gray-600 dark:text-gray-400">
        {job.position}
      </p>

      {job.salary && (
        <p className="text-sm mt-2 font-medium">
            {getCurrencySymbol(job.currency)}
            {job.salary.toLocaleString()}
        </p>
        )}

      {job.workSetup && (
        <p className="text-xs mt-1 text-gray-500 dark:text-gray-400">
          {job.workSetup}
        </p>
      )}

      {job.location && (
        <p className="text-xs mt-1 text-gray-500 dark:text-gray-400">
            📍 {job.location}
        </p>
        )}

      {job.startDate && (
        <p className="text-xs mt-1 text-green-500">
          Starts: {job.startDate}
        </p>
      )}

      <p className="text-xs mt-2 text-gray-400 dark:text-gray-500">
        {new Date(job.date).toLocaleDateString()}
      </p>

      <div className="flex justify-end gap-3 mt-3">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onEdit(job);
          }}
          className="text-blue-500 text-sm hover:underline"
        >
          Edit
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(job.id);
          }}
          className="text-red-500 text-sm hover:underline"
        >
          Delete
        </button>
      </div>
    </div>
  );
};