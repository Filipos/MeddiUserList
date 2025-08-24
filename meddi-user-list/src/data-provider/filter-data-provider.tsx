import React, { useState, ReactNode, useMemo } from 'react';
import FilterContext, {FilterContextInterface} from '../context/filter-context';

type FilterMap = Record<string, any>;

interface FilterDataProviderProps {
  children: ReactNode | ((value: FilterContextInterface) => ReactNode);
}

export const FilterDataProvider: React.FC<FilterDataProviderProps> = ({ children }) => {
  const [filterMap, setFilterMap] = useState<FilterMap>({});

  const updateFilter = (key: string, value: any) => {
    setFilterMap(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  const resetFilter = () => {
    setFilterMap({});
  };

  const value = useMemo(() => ({ filterMap, updateFilter, resetFilter }), [filterMap]);

  return (
    <FilterContext.Provider value={value}>
      {typeof children === 'function' ? children(value) : children}
    </FilterContext.Provider>
  );
};
