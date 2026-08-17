import axios from 'axios';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface Student {
  id: string;
  name: string;
  gender: 'Male' | 'Female' | 'Other';
  age: number;
  dateOfBirth: string;
  email: string;
  phone: string;
  classId?: string;
  enrollmentDate: string;
  status: 'Active' | 'Inactive' | 'Suspended';
}

export interface ClassItem {
  id: string;
  name: string;
  enrolledCount: number;
}

export const getDashboardStats = async () => {
  const [classesRes, studentsRes] = await Promise.all([
    api.get<ClassItem[]>('/classes'),
    api.get<Student[]>('/students'),
  ]);

  const totalStudents = studentsRes.data.length;
  const activeStudents = studentsRes.data.filter(s => s.status === 'Active').length;

  return {
    totalClasses: classesRes.data.length,
    totalStudents,
    activeStudents,
    classes: classesRes.data,
  };
};

export const getClassDetails = async (classId: string, search?: string) => {
  const params = search ? { q: search } : {};
  const [classRes, studentsRes] = await Promise.all([
    api.get<ClassItem>(`/classes/${classId}`),
    api.get<Student[]>(`/classes/${classId}/students`, { params }),
  ]);
  return { classInfo: classRes.data, students: studentsRes.data };
};

export const getStudentById = async (studentId: string) => {
  const res = await api.get<Student>(`/students/${studentId}`);
  return res.data;
};

export const enrollStudentToClass = async (classId: string, studentId: string) => {
  const res = await api.post(`/classes/${classId}/students`, { studentId });
  return res.data;
};

export const removeStudentFromClass = async (classId: string, studentId: string) => {
  const res = await api.delete(`/classes/${classId}/students/${studentId}`);
  return res.data;
};