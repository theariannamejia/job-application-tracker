import { useState } from "react";
import type { Job, JobStatus } from "../types/Job";

interface Props {
  onClose: () => void;
  onSave: (job: Job) => void;
  existingJob?: Job | null;
}

export const AddJobModal = ({
  onClose,
  onSave,
  existingJob,
}: Props) => {
  const [company, setCompany] = useState(existingJob?.company || "");
  const [position, setPosition] = useState(existingJob?.position || "");
  const [status, setStatus] = useState<JobStatus>(
    existingJob?.status || "Applied"
  );
  const [salary, setSalary] = useState<number | undefined>(
    existingJob?.salary
  );
  const [workSetup, setWorkSetup] = useState<
    "WFH" | "Hybrid" | "Onsite"
  >(existingJob?.workSetup || "WFH");
  const [interviewTime, setInterviewTime] = useState(
    existingJob?.interviewTime || ""
  );
  const [startDate, setStartDate] = useState(
    existingJob?.startDate || ""
  );

  const handleSubmit = () => {
    const newJob: Job = {
      id: existingJob?.id || crypto.randomUUID(),
      company,
      position,
      status,
      salary,
      currency,
      workSetup,
      location,
      date: existingJob?.date || new Date().toISOString(),
      interviewTime:
        status === "Interviewing" ? interviewTime : undefined,
      startDate: status === "Offer" ? startDate : undefined,
    };

    onSave(newJob);
    onClose();
  };

  const [currency, setCurrency] = useState(
    existingJob?.currency || "PHP"
  );

  const [location, setLocation] = useState(
    existingJob?.location || ""
  );

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center transition-opacity duration-200">
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-6 rounded-2xl w-96 shadow-xl transition-all duration-200">

        <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-gray-100">
          {existingJob ? "Edit Job" : "Add Job"}
        </h2>

        <input
          type="text"
          placeholder="Company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="w-full h-10 px-3 mb-3 rounded-lg
            border border-gray-300 dark:border-gray-700
            bg-white dark:bg-gray-800
            text-gray-900 dark:text-gray-100
            focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          type="text"
          placeholder="Position"
          value={position}
          onChange={(e) => setPosition(e.target.value)}
          className="w-full h-10 px-3 mb-3 rounded-lg
            border border-gray-300 dark:border-gray-700
            bg-white dark:bg-gray-800
            text-gray-900 dark:text-gray-100
            focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as JobStatus)}
          className="w-full h-10 px-3 mb-3 rounded-lg
            border border-gray-300 dark:border-gray-700
            bg-white dark:bg-gray-800
            text-gray-900 dark:text-gray-100"
        >
          <option>Applied</option>
          <option>Interviewing</option>
          <option>Rejected</option>
          <option>Offer</option>
        </select>

        <input
          type="number"
          placeholder="Salary"
          value={salary ?? ""}
          onChange={(e) =>
            setSalary(
              e.target.value ? Number(e.target.value) : undefined
            )
          }
          className="w-full h-10 px-3 mb-3 rounded-lg
            border border-gray-300 dark:border-gray-700
            bg-white dark:bg-gray-800
            text-gray-900 dark:text-gray-100"
        />

        <select value={currency} onChange={(e) => setCurrency(e.target.value)} className="w-full h-10 px-3 mb-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100">
            <option value="PHP">PHP (₱)</option>
            <option value="USD">USD ($)</option>
            <option value="EUR">EUR (€)</option>
            <option value="GBP">GBP (£)</option>
        </select>

        <select
          value={workSetup}
          onChange={(e) =>
            setWorkSetup(
              e.target.value as "WFH" | "Hybrid" | "Onsite"
            )
          }
          className="w-full h-10 px-3 mb-3 rounded-lg
            border border-gray-300 dark:border-gray-700
            bg-white dark:bg-gray-800
            text-gray-900 dark:text-gray-100"
        >
          <option>WFH</option>
          <option>Hybrid</option>
          <option>Onsite</option>
        </select>

        <input type="text" placeholder="Location (e.g. Philippines, USA)" value={location} onChange={(e) => setLocation(e.target.value)} className="w-full h-10 px-3 mb-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100" />

        {status === "Interviewing" && (
          <input
            type="datetime-local"
            value={interviewTime}
            onChange={(e) => setInterviewTime(e.target.value)}
            className="w-full h-10 px-3 mb-3 rounded-lg
              border border-gray-300 dark:border-gray-700
              bg-white dark:bg-gray-800
              text-gray-900 dark:text-gray-100"
          />
        )}

        {status === "Offer" && (
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full h-10 px-3 mb-3 rounded-lg
              border border-gray-300 dark:border-gray-700
              bg-white dark:bg-gray-800
              text-gray-900 dark:text-gray-100"
          />
        )}

        <div className="flex justify-end gap-3 mt-4">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg
              bg-gray-200 dark:bg-gray-700
              text-gray-900 dark:text-gray-100
              hover:bg-gray-300 dark:hover:bg-gray-600 transition"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="px-4 py-2 rounded-lg
              bg-blue-600 text-white
              hover:bg-blue-700 transition"
          >
            Save
          </button>
        </div>

      </div>
    </div>
  );
};