export type EmployeeCredential = {
  name: string;
  email: string;
  password: string;
};

export const employeeCredentials: EmployeeCredential[] = [
  {
    name: "Sophie Chen",
    email: "sophie.chen@aurora.io",
    password: "Emp#5123",
  },
  {
    name: "Miguel Torres",
    email: "miguel.torres@aurora.io",
    password: "Emp@7482",
  },
  {
    name: "Amelia Novak",
    email: "amelia.novak@aurora.io",
    password: "Emp%6610",
  },
  {
    name: "Noah Ibrahim",
    email: "noah.ibrahim@aurora.io",
    password: "Emp!3904",
  },
];
