import { FilterButton, TextInput } from 'react-admin';

export const AnalysisFilter = (props: any) => (
  <FilterButton {...props}>
    <TextInput label="Customer Name" source="customerName" alwaysOn />
  </FilterButton>
);
