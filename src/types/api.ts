export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  gender: "male" | "female";
  dateOfBirth: string;
  email: string;
  phone: string;
  enrollmentDate: string;
  status: "active" | "inactive";
}

export interface SchoolClass {
  id: string;
  name: string;
  studentIds: string[];
}

export interface ApiList<T> {
  data: T[];
  total: number;
}
