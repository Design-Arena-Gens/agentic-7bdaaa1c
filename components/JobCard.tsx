"use client";
import React from "react";

export type JobItem = {
  id: string;
  platform: "facebook" | "linkedin" | "instagram" | "web";
  title: string;
  snippet?: string;
  url: string;
  location?: string;
  postedAt?: string;
};

export default function JobCard({ job }: { job: JobItem }) {
  const logo = {
    facebook: "??",
    linkedin: "??",
    instagram: "??",
    web: "??",
  }[job.platform];

  return (
    <a
      href={job.url}
      target="_blank"
      rel="noopener noreferrer"
      className="block rounded-lg border border-gray-200 bg-white p-4 shadow-sm hover:shadow-md transition"
    >
      <div className="flex items-start gap-3">
        <div className="text-2xl" aria-hidden>
          {logo}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-semibold truncate">{job.title}</h3>
            {job.postedAt ? (
              <span className="text-xs text-gray-500 whitespace-nowrap">{job.postedAt}</span>
            ) : null}
          </div>
          {job.location ? (
            <p className="mt-1 text-sm text-gray-600">{job.location}</p>
          ) : null}
          {job.snippet ? (
            <p className="mt-2 text-sm text-gray-700 line-clamp-2">{job.snippet}</p>
          ) : null}
          <p className="mt-2 text-xs text-blue-600 break-all">{job.url}</p>
        </div>
      </div>
    </a>
  );
}
