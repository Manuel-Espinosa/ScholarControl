export interface Student {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  country?: string;
  grades?: Grade[];
}

export interface Professor {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  country?: string;
  courses?: Course[];
}

export interface Course {
  id: number;
  name: string;
  description?: string;
  professor_id: number;
  professor?: Professor;
  grades?: Grade[];
}

export interface Grade {
  id: number;
  student_id: number;
  course_id: number;
  grade1: number;
  date_assigned?: string;
  student?: Student;
  course?: Course;
}

export interface UserInfo {
  email: string;
  roles: string[];
  isAuthenticated: boolean;
}

export interface LoginRequest {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface RegisterRequest {
  email: string;
  password: string;
  confirmPassword: string;
  role: string;
  firstName: string;
  lastName: string;
  phone?: string;
  country?: string;
}
