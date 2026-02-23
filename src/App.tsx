import { useState, useEffect } from "react";
import { Column } from "./components/Column";
import { AddJobModal } from "./components/AddJobModal";
import type { Job, JobStatus } from "./types/Job";
import {  DndContext } from "@dnd-kit/core";
import type {  DragEndEvent } from "@dnd-kit/core";
import { useDarkMode } from "./hooks/useDarkMode";
import StatCard from "./components/StatCard";
import { PointerSensor, useSensor, useSensors} from "@dnd-kit/core";
import { JobCharts } from "./components/JobCharts";

function App() {
  const [jobs, setJobs] = useState<Job[]>(() => {
    const saved = localStorage.getItem("jobs");
    return saved ? JSON.parse(saved) : [];
  });

  const [showModal, setShowModal] = useState(false);
  const [editingJob, setEditingJob] = useState<Job | null>(null);

  useEffect(() => {
    localStorage.setItem("jobs", JSON.stringify(jobs));
  }, [jobs]);

  const getJobsByStatus = (status: JobStatus) =>
  jobs
    .filter((job) => job.status === status)
    .filter((job) => {
      const searchTerm = search.toLowerCase();

      return (
        job.company.toLowerCase().includes(searchTerm) ||
        job.position.toLowerCase().includes(searchTerm) ||
        (job.location?.toLowerCase().includes(searchTerm) ?? false) ||
        (job.workSetup?.toLowerCase().includes(searchTerm) ?? false)
      );
    })
    .filter((job) =>
      workFilter === "All" ? true : job.workSetup === workFilter
    )
    .filter((job) => {
      if (minSalary === "") return true;

      if (!job.salary || !job.currency) return false;

      if (salaryCurrencyFilter !== "All" && job.currency !== salaryCurrencyFilter)
        return false;

      return job.salary >= minSalary;
    })
    .filter((job) => {
      if (!dateFrom && !dateTo) return true;

      const jobDate = job.date; // assuming YYYY-MM-DD format

      if (dateFrom && jobDate < dateFrom) return false;
      if (dateTo && jobDate > dateTo) return false;

      return true;
    })

  const [salaryCurrencyFilter, setSalaryCurrencyFilter] = useState<string>("All");

  const [jobToDelete, setJobToDelete] = useState<Job | null>(null);

  const updateJob = (updated: Job) => {
    setJobs(jobs.map((job) => (job.id === updated.id ? updated : job)));
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) return;

    const jobId = active.id as string;
    const newStatus = over.id as JobStatus;

    setJobs((prev) =>
      prev.map((job) =>
        job.id === jobId
          ? { ...job, status: newStatus }
          : job
      )
    );
  };

  const { dark, setDark } = useDarkMode();

  const [search, setSearch] = useState("");
  const [workFilter, setWorkFilter] = useState<string>("All");
  const [minSalary, setMinSalary] = useState<number | "">("");
  const [dateFrom, setDateFrom] = useState<string>("");
  const [dateTo, setDateTo] = useState<string>("");

  const total = jobs.length;
  const interviews = jobs.filter(j => j.status === "Interviewing").length;
  const rejected = jobs.filter(j => j.status === "Rejected").length;
  const offers = jobs.filter(j => j.status === "Offer").length;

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

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const [viewMode, setViewMode] = useState<"board" | "dashboard">("board");

  const salaryByCurrency = jobs.reduce((acc, job) => {
    if (!job.salary || !job.currency) return acc;

    if (!acc[job.currency]) {
      acc[job.currency] = [];
    }

    acc[job.currency].push(job.salary);
    return acc;
  }, {} as Record<string, number[]>);

  const salaryStats = Object.entries(salaryByCurrency).map(
    ([currency, values]) => {
      const avg =
        values.reduce((a, b) => a + b, 0) / values.length;

      const max = Math.max(...values);

      return {
        currency,
        avg: Math.round(avg),
        max,
      };
    }
  );

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950 text-gray-900 dark:text-gray-100 flex">
  
  {/* Sidebar */}
  <aside className="w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 p-6 hidden md:flex flex-col">

    {/* Top Section */}
    <div>
      <h2 className="text-xl font-bold mb-8">Job Tracker</h2>

      <nav className="flex flex-col gap-1">

        {/* BOARD BUTTON */}
        <button
          onClick={() => setViewMode("board")}
          className={`relative text-left px-4 py-2 rounded-lg transition-colors duration-200 ${
            viewMode === "board"
              ? "text-blue-600 dark:text-blue-400 font-medium"
              : "hover:bg-gray-200 dark:hover:bg-gray-800"
          }`}
        >
          {viewMode === "board" && (
            <span className="absolute left-0 top-0 h-full w-1 bg-blue-600 rounded-r" />
          )}
          📋 Board
        </button>

        {/* DASHBOARD BUTTON */}
        <button
          onClick={() => setViewMode("dashboard")}
          className={`relative text-left px-4 py-2 rounded-lg transition-colors duration-200 ${
            viewMode === "dashboard"
              ? "text-blue-600 dark:text-blue-400 font-medium"
              : "hover:bg-gray-200 dark:hover:bg-gray-800"
          }`}
        >
          {viewMode === "dashboard" && (
            <span className="absolute left-0 top-0 h-full w-1 bg-blue-600 rounded-r" />
          )}
          📊 Dashboard
        </button>

      </nav>
    </div>

    {/* Spacer pushes bottom content down */}
    <div className="flex-1" />

    {/* Bottom Section */}
    <div className="border-t border-gray-200 dark:border-gray-800 pt-4">
      <button
        onClick={() => setDark(!dark)}
        className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800 transition"
      >
        {dark ? "☀ Light Mode" : "🌙 Dark Mode"}
      </button>
    </div>

  </aside>

  {/* Main Content */}
  <main className="flex-1 p-6">

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">

        <StatCard title="Total" value={total} />
        <StatCard title="Interviews" value={interviews} />
        <StatCard title="Rejected" value={rejected} />
        <StatCard title="Offers" value={offers} />
        <StatCard title="Average Salary" value="">
          <div className="space-y-1 text-sm">
            {salaryStats.length === 0 && (
              <p className="text-gray-400">No salary data</p>
            )}

            {salaryStats.map((stat) => (
              <div
                key={stat.currency}
                className="flex justify-between text-gray-600 dark:text-gray-300"
              >
                <span>{stat.currency}</span>
                <span>
                  {getCurrencySymbol(stat.currency)}
                  {stat.avg.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </StatCard>

      </div>

      {viewMode === "dashboard" && (
        <>
          <JobCharts jobs={jobs} />
        </>
      )}

      <div className="transition-all duration-300 ease-in-out">

        {viewMode === "board" && (
          <>
            <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-4 mb-6 shadow-sm">
              <div className="flex flex-wrap items-end justify-between gap-4">

                {/* LEFT SIDE FILTERS */}
                <div className="flex flex-wrap items-end gap-4">

                  {/* Search */}
                  <div className="flex flex-col">
                    <label className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                      Search
                    </label>
                    <input
                      type="text"
                      placeholder="Company, position or location..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="h-10 px-4 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800"
                    />
                  </div>

                  {/* Work Setup */}
                  <div className="flex flex-col">
                    <label className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                      Work Setup
                    </label>
                    <select
                      value={workFilter}
                      onChange={(e) => setWorkFilter(e.target.value)}
                      className="h-10 px-4 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800"
                    >
                      <option value="All">All</option>
                      <option value="WFH">WFH</option>
                      <option value="Hybrid">Hybrid</option>
                      <option value="Onsite">Onsite</option>
                    </select>
                  </div>

                  {/* Min Salary */}
                  <div className="flex flex-col">
                    <label className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                      Min Salary
                    </label>
                    <input
                      type="number"
                      placeholder="Enter number"
                      value={minSalary}
                      onChange={(e) =>
                        setMinSalary(e.target.value ? Number(e.target.value) : "")
                      }
                      className="h-10 px-4 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800"
                    />
                  </div>
                  <select
                    value={salaryCurrencyFilter}
                    onChange={(e) => setSalaryCurrencyFilter(e.target.value)}
                    className="px-3 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm"
                  >
                    <option value="All">All Currencies</option>
                    <option value="USD">USD</option>
                    <option value="EUR">EUR</option>
                    <option value="GBP">GBP</option>
                    <option value="PHP">PHP</option>
                  </select>

                  {/* Date From */}
                  <div className="flex flex-col">
                    <label className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                      From
                    </label>
                    <input
                      type="date"
                      value={dateFrom}
                      onChange={(e) => setDateFrom(e.target.value)}
                      className="h-10 px-4 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800"
                    />
                  </div>

                  {/* Date To */}
                  <div className="flex flex-col">
                    <label className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                      To
                    </label>
                    <input
                      type="date"
                      value={dateTo}
                      onChange={(e) => setDateTo(e.target.value)}
                      className="h-10 px-4 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800"
                    />
                  </div>

                  {/* Clear Button */}
                  <div className="flex flex-col">
                    <label className="text-xs invisible mb-1">Clear</label>
                    <button
                      onClick={() => {
                        setSearch("");
                        setWorkFilter("All");
                        setMinSalary("");
                        setDateFrom("");
                        setDateTo("");
                      }}
                      className="h-10 px-4 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition"
                    >
                      Clear
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => setShowModal(true)}
                  className="h-10 px-5 rounded-lg bg-gradient-to-r from-blue-600 to-blue-500 text-white font-medium shadow hover:scale-[1.02] transition"
                >
                  + Add Job
                </button>

              </div>
            </div>

            <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
              <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                <Column
                  title="Applied"
                  jobs={getJobsByStatus("Applied")}
                  onDelete={(id) => setJobToDelete(jobs.find((j) => j.id === id) || null)}
                  onEdit={setEditingJob}
                />
                <Column
                  title="Interviewing"
                  jobs={getJobsByStatus("Interviewing")}
                  onDelete={(id) => setJobToDelete(jobs.find((j) => j.id === id) || null)}
                  onEdit={setEditingJob}
                />
                <Column
                  title="Rejected"
                  jobs={getJobsByStatus("Rejected")}
                  onDelete={(id) => setJobToDelete(jobs.find((j) => j.id === id) || null)}
                  onEdit={setEditingJob}
                />
                <Column
                  title="Offer"
                  jobs={getJobsByStatus("Offer")}
                  onDelete={(id) => setJobToDelete(jobs.find((j) => j.id === id) || null)}
                  onEdit={setEditingJob}
                />
              </div>
            </DndContext>
          </>
        )}
      </div>

      {jobToDelete && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl w-96 shadow-lg">
            <h2 className="text-lg font-bold mb-4">
              Delete Job
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
              Are you sure you want to delete{" "}
              <span className="font-semibold">
                {jobToDelete.company}
              </span>
              ?
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setJobToDelete(null)}
                className="px-4 py-2 rounded bg-gray-300 dark:bg-gray-700"
              >
                Cancel
              </button>

              <button
                onClick={() => {
                  setJobs(
                    jobs.filter((j) => j.id !== jobToDelete.id)
                  );
                  setJobToDelete(null);
                }}
                className="px-4 py-2 rounded bg-red-500 text-white"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {(showModal || editingJob) && (
        <AddJobModal
          existingJob={editingJob}
          onClose={() => {
            setShowModal(false);
            setEditingJob(null);
          }}
          onSave={(job) => {
            if (editingJob) {
              updateJob(job);
            } else {
              setJobs([...jobs, job]);
            }
          }}
        />
      )}
      </main>
    </div>
  );
}

export default App;