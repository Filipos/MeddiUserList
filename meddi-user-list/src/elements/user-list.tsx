import React from 'react';
import { useUserList } from '../context/user-list-context';
import { User } from '../data-type/user-type';
import { UserItem } from './user-item';
import DataStateRenderer from './data-state-renderer';

const UserList: React.FC = () => {
  const { itemList: users, state } = useUserList();

  if (!users || users.length === 0) {
    return <div>No users found.</div>;
  }

  return (
    <DataStateRenderer state={state}>
      <div className="user-list-container">
        {users.map((user: User) => (
          <UserItem key={user.uuid} user={user} />
        ))}
      </div>
    </DataStateRenderer>
  );
};

export default UserList;