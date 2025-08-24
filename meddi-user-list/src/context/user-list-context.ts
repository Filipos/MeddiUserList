import React from "react";
import { User } from "../data-type/user-type";
import { DataState } from "../data-type/data-state";

interface UserListContextInterface {
  state: DataState;
  itemList: User[];
  handlerMap?: {
    load: () => Promise<any>;
  };
}

const UserListContext = React.createContext<UserListContextInterface>({ itemList: [], state: "readyNoData" });

export const useUserList = () => React.useContext(UserListContext);

const result = { Provider: UserListContext.Provider, Consumer: UserListContext.Consumer, useUserList };
export default result;
