export interface User {
  first_name: string;
  last_name: string;
  username: string;
  email: string;
  phone?: string;
  password: string;
  gender?: string;
  date_of_birth?: string;   // ISO date string
  blood_group?: string;
  marital_status?: string;
  nationality?: string;

  address_line1?: string;
  address_line2?: string;
  city?: string;
  state?: string;
  country?: string;
  pincode?: string;

  employee_id?: string;
  department?: string;
  designation?: string;
  joining_date?: string;    // ISO date string
  work_location?: string;
  qualification?: string;
  experience_years?: string;
  skills?: string;

  role?: string;
}
export interface login{
    username: string
    password: string
}
export interface UpdateUser {
  first_name?: string;
  last_name?: string;
  username?: string;
  email?: string;
  phone?: string;
  gender?: string;
}


export interface Task {
    id?: number;
  title?: string;
  description?: string;
}

export interface Todoupdate {
  title?: string;
  description?: string;
}
export interface updateProfile {
  first_name?: string;
  last_name?: string;
  username?: string;
  email?: string;
  phone?: string;
  password?: string;
  gender?: string;
  date_of_birth?: string;
  blood_group?: string;
  marital_status?: string;
  nationality?: string;

  address_line1?: string;
  address_line2?: string;
  city?: string;
  state?: string;
  country?: string;
  pincode?: string;

  employee_id?: string;
  department?: string;
  designation?: string;
  joining_date?: string;
  work_location?: string;
  qualification?: string;
  experience_years?: string;
  skills?: string;
}
