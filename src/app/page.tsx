"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Users,
  UserCheck,
} from "lucide-react";
import { api, getApiError } from "@/lib/api";
import type { ApiList, SchoolClass, Student } from "@/types/api";
import { PageTitle, Spinner, ErrorState } from "@/components/Ui";

export default function Dashboard() {
  const [students, setStudents] = useState<Student[]>([]);
  const [classes, setClasses] = useState<SchoolClass[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [s, c] = await Promise.all([
        api.get<ApiList<Student>>("/students"),
        api.get<ApiList<SchoolClass>>("/classes"),
      ]);
      setStudents(s.data.data);
      setClasses(c.data.data);
    } catch (e) {
      setError(getApiError(e));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);
  const active = students.filter((s) => s.status === "active").length;
  
  if (loading)
    return (
      <>
        <PageTitle
          title="Dashboard"
          description="A quick overview of your school."
        />
        <div className="card">
          <Spinner />
        </div>
      </>
    );
  if (error)
    return (
      <>
        <PageTitle
          title="Dashboard"
          description="A quick overview of your school."
        />
        <div className="card">
          <ErrorState message={error} onRetry={load} />
        </div>
      </>
    );
  return (
    <>
      <PageTitle
        title="Dashboard"
        description="A quick overview of your school."
      />
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <Stat
          icon={Users}
          label="Total students"
          value={students.length}
          note="Registered students"
        />
        <Stat
          icon={BookOpen}
          label="Total classes"
          value={classes.length}
          note="Available classes"
        />
        <Stat
          icon={UserCheck}
          label="Active students"
          value={active}
          note={`${students.length - active} inactive`}
        />
      </section>
      <section className="mt-7">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold">Available classes</h2>
            <p className="text-sm text-slate-500">
              Choose a class to manage its students.
            </p>
          </div>
          <Link
            href="/classes"
            className="inline-flex items-center gap-1 text-sm font-semibold text-[#3658d8]"
          >
            View all <ArrowRight size={16} />
          </Link>
        </div>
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
                <span className="text-xs font-semibold text-slate-400">
                  {c.id}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-bold">{c.name}</h3>
              <p className="mt-1 text-sm text-slate-500">
                {c.studentIds.length} enrolled students
              </p>
              <div className="mt-5 flex items-center text-sm font-semibold text-[#3658d8]">
                Manage class{" "}
                <ArrowRight
                  size={15}
                  className="ml-1 transition group-hover:translate-x-1"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
function Stat({
  icon: Icon,
  label,
  value,
  note,
}: {
  icon: React.ElementType;
  label: string;
  value: number;
  note: string;
}) {
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="mt-2 text-3xl font-bold">{value}</p>
          <p className="mt-1 text-xs text-slate-400">{note}</p>
        </div>
        <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#eef2ff] text-[#3658d8]">
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}
