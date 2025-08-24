import React from 'react';
import './App.css';
import UserListDataProvider from './data-provider/user-list-data-provider';
import UserList from './elements/user-list';
import TextInput from './filters/text-input';
import { FilterDataProvider } from './data-provider/filter-data-provider';
import ResetButton from './filters/reset-button';
import ReloadButton from './elements/relaod-button';

function App() {
  return (
    <div className="App">
      <FilterDataProvider>
        {({filterMap}) => (
          <UserListDataProvider email={filterMap.email} name={filterMap.name}>
            <h1>User List</h1>
            <div style={{ padding: 16, display: 'flex', gap: 16 }}>
              <TextInput name="name" placeholder="Search users..." />
              <TextInput name="email" placeholder="Search by email..." />
              <ResetButton />
              <ReloadButton />
            </div>
            <UserList />
          </UserListDataProvider>
        )}
      </FilterDataProvider>
    </div>
  );
}

export default App;
