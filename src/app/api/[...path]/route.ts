import { NextRequest, NextResponse } from "next/server";
import { students } from "@/mocks/data/students";
import { classes } from "@/mocks/data/classes";

const wait = () => new Promise((r) => setTimeout(r, 350));

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ path: string[] }> },
) {
  await wait();
  const { path } = await params;
  if (path[0] === "classes") {
    if (path.length === 1)
      return NextResponse.json({ data: classes, total: classes.length });
    const c = classes.find((x) => x.id === path[1]);
    if (!c)
      return NextResponse.json({ message: "Class not found" }, { status: 404 });
    if (path[2] === "students") {
      const q = req.nextUrl.searchParams.get("search")?.toLowerCase().trim();
      let list = students.filter((s) => c.studentIds.includes(s.id));
      if (q)
        list = list.filter(
          (s) =>
            `${s.firstName} ${s.lastName}`.toLowerCase().includes(q) ||
            s.id.toLowerCase().includes(q),
        );
      return NextResponse.json({ data: list, total: list.length });
    }
    return NextResponse.json(c);
  }
  if (path[0] === "students") {
    if (path.length === 1)
      return NextResponse.json({ data: students, total: students.length });
    const s = students.find((x) => x.id === path[1]);
    return s
      ? NextResponse.json(s)
      : NextResponse.json({ message: "Student not found" }, { status: 404 });
  }
  return NextResponse.json({ message: "Not found" }, { status: 404 });
}

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ path: string[] }> },
) {
  await wait();
  const { path } = await params;
  if (path[0] !== "classes" || path[2] !== "students")
    return NextResponse.json({ message: "Not found" }, { status: 404 });
  const c = classes.find((x) => x.id === path[1]);
  if (!c)
    return NextResponse.json({ message: "Class not found" }, { status: 404 });
  const body = (await req.json()) as { studentId?: string };
  if (!body.studentId)
    return NextResponse.json(
      { message: "Student ID is required" },
      { status: 400 },
    );
  const s = students.find((x) => x.id === body.studentId);
  if (!s)
    return NextResponse.json({ message: "Student not found" }, { status: 404 });
  if (c.studentIds.includes(s.id))
    return NextResponse.json(
      { message: "Student is already enrolled in this class" },
      { status: 409 },
    );
  c.studentIds.push(s.id);
  return NextResponse.json(
    { message: "Student enrolled successfully", data: s },
    { status: 201 },
  );
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ path: string[] }> },
) {
  await wait();
  const { path } = await params;
  if (path[0] !== "classes" || path[2] !== "students" || !path[3])
    return NextResponse.json({ message: "Not found" }, { status: 404 });
  const c = classes.find((x) => x.id === path[1]);
  if (!c)
    return NextResponse.json({ message: "Class not found" }, { status: 404 });
  const i = c.studentIds.indexOf(path[3]);
  if (i < 0)
    return NextResponse.json(
      { message: "Student is not enrolled in this class" },
      { status: 404 },
    );
  c.studentIds.splice(i, 1);
  return NextResponse.json({ message: "Student removed successfully" });
}
