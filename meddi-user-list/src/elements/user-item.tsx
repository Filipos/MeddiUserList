import React from 'react';
import { User } from '../data-type/user-type';

type UserItemProps = {
  user: User;
};
export const UserItem: React.FC<UserItemProps> = ({ user }) => (
  <div className="user-list-item">
    <img
      src={user.avatar.url}
      alt="Users avatar"
      className="user-list-item-avatar"
    />
    <div className="user-list-item-name-container">
      <div><b>{user.first_name} {user.last_name}</b></div>
      {user.email}
    </div>
    
    <div>{user.avatar.description}</div>
  </div>
);