import { createContext } from "react";

const UserContext = createContext({
  isLoggedUser: "Guest",
  setLoggedinInfo: () => {},
  user: null,
});

export default UserContext;