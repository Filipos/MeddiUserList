import React, { useEffect, useMemo, useRef, useState } from "react";
import UserListContext from "../context/user-list-context";
import { User } from "../data-type/user-type";
import { DataState } from "../data-type/data-state";

const BASE_URI: string = "https://fakerapi.it/api/v2/custom";
const PARAMS: Record<string, string> = {
  quantity: "20",
  locale: "cs_CZ",
  uuid: "uuid",
  first_name: "firstName",
  last_name: "lastName",
  email: "email",
  avatar: "image"
};
const QUERY = new URLSearchParams(PARAMS);

interface UserListDataProviderProps {
  children: React.ReactNode;
  name?: string;
  email?: string;
}

const UserListDataProvider: React.FC<UserListDataProviderProps> = ({ children, name, email }: UserListDataProviderProps) => {
  const [userList, setUserList] = useState<User[]>([]);
  const [state, setState] = useState<DataState>("readyNoData");

  const handlerMap = useRef({
    load: async () => {
      setState("loading");

      try {
        const response = await fetch(`${BASE_URI}?${QUERY.toString()}`);
        const data = await response.json();

        setUserList(
          data.data.map((user: User): User => ({
            uuid: user.uuid,
            first_name: user.first_name,
            last_name: user.last_name,
            email: user.email,
            avatar: user.avatar
          }))
        );

        setState("ready");
      } catch (error) {
        console.error("Error fetching user data:", error);
        setUserList([]);
        setState("error");
      }
    }
  });

  useEffect(() => {
    handlerMap.current.load();
  }, []);

  const filtedList: User[] = useMemo(() => {
    const result = userList.filter(user => {
      // filter out users by name
      if (name && !user.first_name.includes(name) && !user.last_name.includes(name)) {
        return false;
      }

      // filter out users by email
      if (email && !user.email.includes(email)) {
        return false;
      }

      return true;
    });
    return result;
  }, [userList, name, email]);

  return (
    <UserListContext.Provider value={{ itemList: filtedList, handlerMap: handlerMap.current, state }}>
      {children}
    </UserListContext.Provider>
  );
};

export default UserListDataProvider;
