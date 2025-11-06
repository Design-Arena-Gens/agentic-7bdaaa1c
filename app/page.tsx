"use client";
import React, { useEffect, useMemo, useState } from "react";
import JobCard, { JobItem } from "../components/JobCard";

type SearchResponse = {
  results: JobItem[];
  usedProvider: string;
  tookMs: number;
  errors?: string[];
};

const DEFAULT_LOCATION = "Butwal, Nepal";

export default function HomePage() {
  const [keywords, setKeywords] = useState("job hiring vacancy");
  const [location, setLocation] = useState(DEFAULT_LOCATION);
  const [platforms, setPlatforms] = useState({ facebook: true, linkedin: true, instagram: true });
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<SearchResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const query = useMemo(() => ({ keywords, location, platforms }), [keywords, location, platforms]);

  async function runSearch() {
    setLoading(true);
    setError(null);
    setData(null);
    try {
      const resp = await fetch("/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...query }),
      });
      if (!resp.ok) throw new Error(`Request failed: ${resp.status}`);
      const json: SearchResponse = await resp.json();
      setData(json);
    } catch (e: any) {
      setError(e?.message || "Search failed");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    runSearch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const selectedCount = Object.values(platforms).filter(Boolean).length;

  return (
    <main className="container py-8">
      <h1 className="text-2xl font-bold">Social Job Search: Butwal Area</h1>
      <p className="mt-1 text-sm text-gray-600">
        Finds public job posts from Facebook, LinkedIn and Instagram near Butwal.
      </p>

      <section className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="md:col-span-2 space-y-4">
          <div className="grid gap-3 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium">Keywords</label>
              <input
                className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                placeholder="job hiring vacancy"
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Location</label>
              <input
                className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder={DEFAULT_LOCATION}
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-3 items-center">
            {(["facebook", "linkedin", "instagram"] as const).map((p) => (
              <label key={p} className="inline-flex items-center gap-2 select-none">
                <input
                  type="checkbox"
                  checked={(platforms as any)[p]}
                  onChange={(e) => setPlatforms((s) => ({ ...s, [p]: e.target.checked }))}
                />
                <span className="capitalize">{p}</span>
              </label>
            ))}

            <button
              onClick={runSearch}
              className="ml-auto inline-flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-60"
              disabled={loading || selectedCount === 0}
            >
              {loading ? "Searching..." : "Search"}
            </button>
          </div>

          {error ? (
            <div className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">
              {error}
            </div>
          ) : null}

          <div className="grid gap-3">
            {data?.results?.length ? (
              data.results.map((job) => <JobCard key={job.id} job={job} />)
            ) : (
              <div className="text-sm text-gray-600 py-8">{loading ? "" : "No results yet."}</div>
            )}
          </div>
        </div>

        <aside className="space-y-3">
          <div className="rounded-lg border border-gray-200 bg-white p-4">
            <h2 className="font-semibold">Search Info</h2>
            <ul className="mt-2 text-sm text-gray-700 space-y-1">
              <li><b>Keywords</b>: {keywords || "?"}</li>
              <li><b>Location</b>: {location || "?"}</li>
              <li><b>Platforms</b>: {Object.entries(platforms).filter(([,v])=>v).map(([k])=>k).join(", ") || "?"}</li>
              <li><b>Provider</b>: {data?.usedProvider || "?"}</li>
              <li><b>Took</b>: {data ? `${data.tookMs} ms` : "?"}</li>
              {data?.errors?.length ? (
                <li className="text-xs text-red-600">{data.errors.join("; ")}</li>
              ) : null}
            </ul>
          </div>

          <div className="rounded-lg border border-gray-200 bg-white p-4">
            <h3 className="font-semibold">Tips</h3>
            <ul className="mt-2 list-disc pl-5 text-sm text-gray-700 space-y-1">
              <li>Try keywords like: "hiring", "vacancy", "job", "opening"</li>
              <li>Include role names: "accountant", "teacher", "sales"</li>
              <li>Use nearby areas: "Rupandehi", "Sainamaina", "Tilottama"</li>
            </ul>
          </div>
        </aside>
      </section>
    </main>
  );
}
