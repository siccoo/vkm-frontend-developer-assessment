"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";
import { api, getApiError } from "@/lib/api";
import type { ApiList, SchoolClass } from "@/types/api";
import { PageTitle, Spinner, ErrorState } from "@/components/Ui";

export default function Classes() {
  const [classes, setClasses] = useState<SchoolClass[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  
  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const r = await api.get<ApiList<SchoolClass>>("/classes");
      setClasses(r.data.data);
    } catch (e) {
      setError(getApiError(e));
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    load();
  }, [load]);

  return (
    <>
      <PageTitle
        title="Classes"
        description="View and manage the students enrolled in each class."
      />
      {loading ? (
        <div className="card">
          <Spinner />
        </div>
      ) : error ? (
        <div className="card">
          <ErrorState message={error} onRetry={load} />
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {classes.map((c) => (
            <Link
              key={c.id}
              href={`/classes/${c.id}`}
              className="card group p-5 transition hover:-translate-y-0.5 hover:border-[#cbd4ff] hover:shadow-md"
            >
              <div className="flex items-start justify-between">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#eef2ff] text-[#3658d8]">
                  <GraduationCap size={21} />
                </div>
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-500">
                  {c.id}
                </span>
              </div>
              <h2 className="mt-5 text-xl font-bold">{c.name}</h2>
              <p className="mt-1 text-sm text-slate-500">
                {c.studentIds.length} enrolled students
              </p>
              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-sm font-semibold text-[#3658d8]">
                <span>Open class</span>
                <ArrowRight
                  size={17}
                  className="transition group-hover:translate-x-1"
                />
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
