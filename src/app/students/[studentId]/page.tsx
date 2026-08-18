"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, CalendarDays, Mail, Phone, UserRound } from "lucide-react";
import { api, getApiError } from "@/lib/api";
import type { ApiList, SchoolClass, Student } from "@/types/api";
import { ErrorState, PageTitle, Spinner, StatusBadge } from "@/components/Ui";

export default function StudentDetails() {
  const { studentId } = useParams<{ studentId: string }>();
  const [student, setStudent] = useState<Student | null>(null);
  const [className, setClassName] = useState("Not assigned");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [s, c] = await Promise.all([
        api.get<Student>(`/students/${studentId}`),
        api.get<ApiList<SchoolClass>>("/classes"),
      ]);
      setStudent(s.data);
      const assigned = c.data.data.find((x) =>
        x.studentIds.includes(studentId),
      );
      setClassName(assigned?.name ?? "Not assigned");
    } catch (e) {
      setError(getApiError(e));
    } finally {
      setLoading(false);
    }
  }, [studentId]);
  useEffect(() => {
    load();
  }, [load]);
  const info = [
    {
      Icon: CalendarDays,
      label: "Date of birth",
      value: formatDate(student?.dateOfBirth ?? "2000-01-01"),
    },
    {
      Icon: UserRound,
      label: "Gender",
      value: capitalize(student?.gender ?? ""),
    },
    { Icon: Mail, label: "Email", value: student?.email ?? "" },
    { Icon: Phone, label: "Phone number", value: student?.phone ?? "" },
    { Icon: UserRound, label: "Class", value: className },
    {
      Icon: CalendarDays,
      label: "Enrollment date",
      value: formatDate(student?.enrollmentDate ?? "2000-01-01"),
    },
  ];
  if (loading)
    return (
      <>
        <Link
          href="/classes"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-500"
        >
          <ArrowLeft size={16} />
          Back to classes
        </Link>
        <div className="card">
          <Spinner />
        </div>
      </>
    );
  if (error || !student)
    return (
      <>
        <Link
          href="/classes"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-500"
        >
          <ArrowLeft size={16} />
          Back to classes
        </Link>
        <div className="card">
          <ErrorState message={error || "Student not found."} onRetry={load} />
        </div>
      </>
    );
  return (
    <>
      <Link
        href={className !== "Not assigned" ? "/classes" : "/"}
        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-900"
      >
        <ArrowLeft size={16} />
        Back
      </Link>
      <PageTitle
        title={`${student.firstName} ${student.lastName}`}
        description={`Student ID: ${student.id}`}
      />
      <div className="grid gap-5 lg:grid-cols-[280px_1fr]">
        <aside className="card p-6">
          <div className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-[#eef2ff] text-3xl font-bold text-[#3658d8]">
            {student.firstName[0]}
            {student.lastName[0]}
          </div>
          <div className="mt-5 text-center">
            <h2 className="text-xl font-bold">
              {student.firstName} {student.lastName}
            </h2>
            <p className="mt-1 text-sm text-slate-500">{student.id}</p>
            <div className="mt-4">
              <StatusBadge status={student.status} />
            </div>
          </div>
        </aside>
        <section className="card p-5 sm:p-7">
          <h2 className="text-lg font-bold">Student information</h2>
          <p className="mt-1 text-sm text-slate-500">
            Details returned by the student API.
          </p>
          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            {info.map(({ Icon, label, value }) => (
              <div
                key={label}
                className="rounded-xl border border-slate-100 bg-slate-50/70 p-4"
              >
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                  <Icon size={15} />
                  {label}
                </div>
                <p className="mt-2 break-words text-sm font-semibold text-slate-800">
                  {value}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-xl border border-slate-100 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              Enrollment status
            </p>
            <div className="mt-2">
              <StatusBadge status={student.status} />
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

function formatDate(v: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(v + "T00:00:00"));
}

function capitalize(v: string) {
  return v.charAt(0).toUpperCase() + v.slice(1);
}
