let userName: string = "Max";

userName = "Temp";

let userID: string | number | boolean = "abc1";
userID = 123;
userID = true;

let user: object;
user = {
  name: "Max",
  age: 34,
  isAdmin: true,
  id: "abc",
};

// type User = typeof user;
// let user2: User;
// user2 = {
//   name: "a",
//   age: 1,
//   isAdmin: false,
//   id: "123",
// };

let hobbies: Array<string>;

hobbies = ["Sports", "Cooking", "Reading"];

function add(a: number, b: number): number {
  const result = a + b;
  console.log(result);
  return result;
}

type AddFn = (a: number, b: number) => number;
function calculate(a: number, b: number, calcFn: AddFn) {
  calcFn(a, b);
}

calculate(2, 3, add);

interface Credentials {
  password: string;
  email: string;
}

interface Credentials {
  mode: string;
}

let creds: Credentials;

creds = {
  password: "1234",
  email: "test@naver.com ",
  mode: "asd",
};

class AuthCredentials implements Credentials {
  password: string = "";
  email: string = "";
  userName: string = "";
  mode: string = "";
}

// type Admin = {
//   permissions: string[];
// };

// type User = {
//   userName: string;
// };

// type AppAdmin = Admin & User;

// let admin: AppAdmin;

// admin = {
//   permissions: ["login"],
//   userName: "Max",
// };

interface Admin {
  permissions: string[];
}

interface User {
  userName: string;
}

type Role = "admin" | "user" | "editor";
let role: "admin" | "user" | "editor";

function performAction(action: string | number, role: Role) {
  if (role === "admin" && typeof action === "string") {
    console.log(action);
  }
}

type DataStorage<T> = {
  storage: T[];
  add: (data: T) => void;
};

const dataStorage: DataStorage<string> = {
  storage: [],
  add(data) {
    this.storage.push(data);
  },
};
const userStorage: DataStorage<User> = {
  storage: [],
  add(data) {
    // this.storage.push(data);
  },
};

function merge<T, U>(a: T, b: U) {
  return { ...a, ...b };
}

const newUser = merge({ name: "Max" }, { age: 35 });
