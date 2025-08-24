import React from "react";

export interface FilterContextInterface {
  filterMap: Record<string, string>;
  updateFilter: (key: string, value: string) => void;
  resetFilter: () => void;
}

const FilterContext = React.createContext<FilterContextInterface>({ filterMap: {}, updateFilter: () => {}, resetFilter: () => {} });

export const useFilterContext = () => React.useContext(FilterContext);

const result = { Provider: FilterContext.Provider, Consumer: FilterContext.Consumer, useFilterContext };
export default result;
