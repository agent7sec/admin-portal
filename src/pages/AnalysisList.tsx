import { List, Datagrid, TextField, DateField, BulkDeleteButton } from 'react-admin';
import { AnalysisFilter } from '../components/AnalysisFilter';
import { BulkApproveButton } from '../components/BulkApproveButton';

const AnalysisBulkActionButtons = () => (
  <>
    <BulkApproveButton />
    <BulkDeleteButton />
  </>
);

export const AnalysisList = (props: any) => (
  <List {...props} filters={<AnalysisFilter />}>
    <Datagrid rowClick="show" bulkActionButtons={<AnalysisBulkActionButtons />}>
      <TextField source="id" />
      <TextField source="customerName" />
      <DateField source="submissionDate" />
      <TextField source="programmingLanguage" />
      <TextField source="summary" />
    </Datagrid>
  </List>
);
