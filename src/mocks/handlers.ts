import { http, HttpResponse, delay } from "msw";
import { students } from "./data/students";
import { classes } from "./data/classes";

const findClass = (id: string) => classes.find((c) => c.id === id);
const findStudent = (id: string) => students.find((s) => s.id === id);

export const handlers = [
  // ----------------------------------------
  // GET /api/classes
  // ----------------------------------------
  http.get("/api/classes", async () => {
    await delay(450);

    return HttpResponse.json({
      data: classes,
    });
  }),

  // ----------------------------------------
  // GET /api/classes/:classId
  // ----------------------------------------
  http.get("/api/classes/:classId", async ({ params }) => {
    await delay(450);

    const c = findClass(String(params.classId));
    return c
      ? HttpResponse.json(c)
      : HttpResponse.json({ message: "Class not found" }, { status: 404 });
  }),

  // ----------------------------------------
  // GET /api/classes/:classId/students
  // ----------------------------------------
  http.get("/api/classes/:classId/students", async ({ params, request }) => {
    await delay(450);

    const c = findClass(String(params.classId));
    if (!c)
      return HttpResponse.json({ message: "Class not found" }, { status: 404 });
    const q = new URL(request.url).searchParams
      .get("search")
      ?.toLowerCase()
      .trim();
    let list = students.filter((s) => c.studentIds.includes(s.id));
    if (q)
      list = list.filter(
        (s) =>
          `${s.firstName} ${s.lastName}`.toLowerCase().includes(q) ||
          s.id.toLowerCase().includes(q),
      );
    return HttpResponse.json({ data: list, total: list.length });
  }),

  // ----------------------------------------
  // GET /api/students
  // ----------------------------------------
  http.get("/api/students", async () => {
    await delay(450);

    return HttpResponse.json({
      data: students,
      total: students.length,
    });
  }),

  // ----------------------------------------
  // GET /api/students/:studentId
  // ----------------------------------------
  http.get("/api/students/:studentId", async ({ params }) => {
    await delay(450);

    const s = findStudent(String(params.studentId));
    return s
      ? HttpResponse.json(s)
      : HttpResponse.json({ message: "Student not found" }, { status: 404 });
  }),

  // ----------------------------------------
  // POST /api/classes/:classId/students
  // ----------------------------------------
  http.post("/api/classes/:classId/students", async ({ params, request }) => {
    await delay(500);

    const c = findClass(String(params.classId));
    if (!c)
      return HttpResponse.json({ message: "Class not found" }, { status: 404 });
    const body = (await request.json()) as { studentId?: string };
    if (!body.studentId)
      return HttpResponse.json(
        { message: "Student ID is required" },
        { status: 400 },
      );
    const s = findStudent(body.studentId);
    if (!s)
      return HttpResponse.json(
        { message: "Student not found" },
        { status: 404 },
      );
    if (c.studentIds.includes(s.id))
      return HttpResponse.json(
        { message: "Student is already enrolled in this class" },
        { status: 409 },
      );
    c.studentIds.push(s.id);
    return HttpResponse.json(
      { message: "Student enrolled successfully", data: s },
      { status: 201 },
    );
  }),

  // ----------------------------------------
  // DELETE /api/classes/:classId/students/:studentId
  // ----------------------------------------
  http.delete(
    "/api/classes/:classId/students/:studentId",
    async ({ params }) => {
      await delay(500);

      const c = findClass(String(params.classId));
      if (!c)
        return HttpResponse.json(
          { message: "Class not found" },
          { status: 404 },
        );
      const i = c.studentIds.indexOf(String(params.studentId));
      if (i < 0)
        return HttpResponse.json(
          { message: "Student is not enrolled in this class" },
          { status: 404 },
        );
      c.studentIds.splice(i, 1);
      return HttpResponse.json({ message: "Student removed successfully" });
    },
  ),
];
