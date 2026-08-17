"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Plus,
  Search,
  Trash2,
  Users,
  LoaderCircle,
} from "lucide-react";
import { api, getApiError } from "@/lib/api";
import type { ApiList, SchoolClass, Student } from "@/types/api";
import {
  EmptyState,
  ErrorState,
  PageTitle,
  Spinner,
  StatusBadge,
  Toast,
  ConfirmDialog,
} from "@/components/Ui";

export default function ClassOverview() {
  const { classId } = useParams<{ classId: string }>();
  const [schoolClass, setSchoolClass] = useState<SchoolClass | null>(null);
  const [students, setStudents] = useState<Student[]>([]);
  const [allStudents, setAllStudents] = useState<Student[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [listLoading, setListLoading] = useState(false);
  const [error, setError] = useState("");
  const [toast, setToast] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [enrollOpen, setEnrollOpen] = useState(false);
  const [selected, setSelected] = useState("");
  const [enrolling, setEnrolling] = useState(false);
  const [removeTarget, setRemoveTarget] = useState<Student | null>(null);
  const [removing, setRemoving] = useState(false);
  const loadClass = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [c, s, a] = await Promise.all([
        api.get<SchoolClass>(`/classes/${classId}`),
        api.get<ApiList<Student>>(`/classes/${classId}/students`),
        api.get<ApiList<Student>>("/students"),
      ]);
      setSchoolClass(c.data);
      setStudents(s.data.data);
      setAllStudents(a.data.data);
    } catch (e) {
      setError(getApiError(e));
    } finally {
      setLoading(false);
    }
  }, [classId]);
  const loadStudents = useCallback(
    async (q = "") => {
      setListLoading(true);
      try {
        const r = await api.get<ApiList<Student>>(
          `/classes/${classId}/students`,
          { params: q ? { search: q } : undefined },
        );
        setStudents(r.data.data);
      } catch (e) {
        setToast({ type: "error", message: getApiError(e) });
      } finally {
        setListLoading(false);
      }
    },
    [classId],
  );
  useEffect(() => {
    loadClass();
  }, [loadClass]);
  useEffect(() => {
    const t = setTimeout(() => {
      if (!loading) loadStudents(search);
    }, 350);
    return () => clearTimeout(t);
  }, [search, loadStudents, loading]);
  const available = useMemo(
    () => allStudents.filter((s) => !schoolClass?.studentIds.includes(s.id)),
    [allStudents, schoolClass],
  );

  async function enroll() {
    if (!selected) return;
    setEnrolling(true);
    try {
      await api.post(`/classes/${classId}/students`, { studentId: selected });
      setToast({
        type: "success",
        message: "Student enrolled successfully.",
      });
      setSelected("");
      setEnrollOpen(false);

      await loadClass();
    } catch (e) {
      setToast({
        type: "error",
        message: getApiError(e),
      });
    } finally {
      setEnrolling(false);
    }
  }

  async function remove() {
    if (!removeTarget) return;
    setRemoving(true);
    try {
      await api.delete(`/classes/${classId}/students/${removeTarget.id}`);
      setToast({
        type: "success",
        message: `${removeTarget.firstName} ${removeTarget.lastName} removed from ${schoolClass?.name}.`,
      });
      setRemoveTarget(null);
      await loadClass();
    } catch (e) {
      setToast({
        type: "error",
        message: getApiError(e),
      });
    } finally {
      setRemoving(false);
    }
  }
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
  if (error || !schoolClass)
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
          <ErrorState
            message={error || "Class not found."}
            onRetry={loadClass}
          />
        </div>
      </>
    );
    
  return (
    <>
      <Link
        href="/classes"
        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-900"
      >
        <ArrowLeft size={16} />
        Back to classes
      </Link>
      <PageTitle
        title={schoolClass.name}
        description={`Class ID: ${schoolClass.id} · ${schoolClass.studentIds.length} enrolled students`}
        action={
          <button
            onClick={() => setEnrollOpen(true)}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#3658d8] px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#2e4bc2]"
          >
            <Plus size={17} />
            Enroll student
          </button>
        }
      />
      <div className="card overflow-hidden">
        <div className="flex flex-col gap-4 border-b border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-slate-100">
              <Users size={19} />
            </div>
            <div>
              <p className="font-semibold">Enrolled students</p>
              <p className="text-xs text-slate-500">
                Search by name or student ID
              </p>
            </div>
          </div>
          <label className="relative block w-full sm:w-80">
            <span className="sr-only">Search students</span>
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={17}
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search students..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-[#3658d8] focus:ring-2 focus:ring-[#3658d8]/10"
            />
          </label>
        </div>
        {listLoading ? (
          <Spinner label="Searching students..." />
        ) : students.length === 0 ? (
          <EmptyState
            title={search ? "No students found" : "No students enrolled"}
            description={
              search
                ? "Try another name or student ID."
                : "Enroll an existing student to get started."
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3">Student</th>
                  <th className="px-5 py-3">Student ID</th>
                  <th className="px-5 py-3">Gender</th>
                  <th className="px-5 py-3">Age</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {students.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-4">
                      <Link
                        href={`/students/${s.id}`}
                        className="font-semibold hover:text-[#3658d8]"
                      >
                        {s.firstName} {s.lastName}
                      </Link>
                      <p className="mt-0.5 text-xs text-slate-400">{s.email}</p>
                    </td>
                    <td className="px-5 py-4 text-slate-600">{s.id}</td>
                    <td className="px-5 py-4 capitalize text-slate-600">
                      {s.gender}
                    </td>
                    <td className="px-5 py-4 text-slate-600">
                      {age(s.dateOfBirth)}
                    </td>
                    <td className="px-5 py-4">
                      <StatusBadge status={s.status} />
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button
                        onClick={() => setRemoveTarget(s)}
                        className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50"
                      >
                        <Trash2 size={14} />
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      {toast && <Toast {...toast} onClose={() => setToast(null)} />}{" "}
      {enrollOpen && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/45 p-4">
          <div
            role="dialog"
            aria-modal="true"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
          >
            <h2 className="text-lg font-bold">Enroll a student</h2>
            <p className="mt-1 text-sm text-slate-500">
              Select an existing student to add to {schoolClass.name}.
            </p>
            <label className="mt-5 block text-sm font-semibold">
              Student
              <select
                value={selected}
                onChange={(e) => setSelected(e.target.value)}
                className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 outline-none focus:border-[#3658d8]"
              >
                <option value="">Select a student</option>
                {available.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.firstName} {s.lastName} · {s.id}
                  </option>
                ))}
              </select>
            </label>
            {available.length === 0 && (
              <p className="mt-3 text-sm text-amber-600">
                All students are already enrolled in this class.
              </p>
            )}
            <div className="mt-6 flex justify-end gap-3">
              <button
                disabled={enrolling}
                onClick={() => setEnrollOpen(false)}
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold"
              >
                Cancel
              </button>
              <button
                disabled={!selected || enrolling}
                onClick={enroll}
                className="inline-flex items-center gap-2 rounded-lg bg-[#3658d8] px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
              >
                {enrolling && (
                  <LoaderCircle size={16} className="animate-spin" />
                )}
                Enroll
              </button>
            </div>
          </div>
        </div>
      )}
      {removeTarget && (
        <ConfirmDialog
          studentName={`${removeTarget.firstName} ${removeTarget.lastName}`}
          loading={removing}
          onCancel={() => setRemoveTarget(null)}
          onConfirm={remove}
        />
      )}
    </>
  );
}
function age(dob: string) {
  const d = new Date(dob);
  const now = new Date();
  let a = now.getFullYear() - d.getFullYear();
  if (
    now.getMonth() < d.getMonth() ||
    (now.getMonth() === d.getMonth() && now.getDate() < d.getDate())
  )
    a--;
  return a;
}
