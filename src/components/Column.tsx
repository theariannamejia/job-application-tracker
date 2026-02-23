import type { Job, JobStatus } from "../types/Job";
import { JobCard } from "./JobCard";
import { useDroppable } from "@dnd-kit/core";

interface Props {
  title: JobStatus;
  jobs: Job[];
  onDelete: (id: string) => void;
  onEdit: (job: Job) => void;
}

export const Column = ({
  title,
  jobs,
  onDelete,
  onEdit,
}: Props) => {
  const { setNodeRef, isOver } = useDroppable({
    id: title,
  });

  return (
    <div
      ref={setNodeRef}
      className={`p-4 rounded-2xl w-full transition-colors ${isOver ? "bg-blue-100 dark:bg-blue-900/40" : "bg-white dark:bg-gray-900"} border border-gray-200 ark:border-gray-800 shadow-sm`}
    >
      <div className="flex justify-between items-center mb-4">
        <h2 className="font-bold text-lg">{title}</h2>
        <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full">
          {jobs.length}
        </span>
      </div>

      {jobs.map((job) => (
        <JobCard
          key={job.id}
          job={job}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
};