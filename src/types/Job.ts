export type JobStatus = "Applied" | "Interviewing" | "Rejected" | "Offer";

export interface Job {
    id: string;
    company: string;
    position: string;
    status: JobStatus;
    salary?: number;
    currency?: string;
    workSetup?: "WFH" | "Hybrid" | "Onsite";
    location?: string;
    date: string;
    interviewTime?: string;
    startDate?: string;
}