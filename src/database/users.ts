import bcrypt from "bcryptjs";

export interface User {
  id: number;
  email: string;
  password: string;
}

const users: User[] = [
  {
    id: 1,
    email: "admin@email.com",
    password: bcrypt.hashSync("123456", 8),
  },
];

export default users;