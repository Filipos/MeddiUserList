import React from 'react';
import { DataState } from '../data-type/data-state';

export type DataStateRendererProps = {
  children: React.ReactElement;
  state: DataState
};

const DataStateRenderer: React.FC<DataStateRendererProps> = ({ children, state }) => {
  if (state === "error") {
    return <div>Server error</div>;
  }

  if (state === "loading") {
    return <div>Loading...</div>;
  }

  return children;
};

export default DataStateRenderer;