import { Show, TopToolbar, Button, useRecordContext, useNotify, useRefresh, useUpdate, SimpleShowLayout, TextField, DateField } from 'react-admin';
import CheckIcon from '@mui/icons-material/Check';

const AnalysisShowActions = () => {
  const record = useRecordContext();
  const notify = useNotify();
  const refresh = useRefresh();
  const [update, { isLoading }] = useUpdate();

  const handleApprove = async () => {
    if (!record) {
      notify('Error: No record available', { type: 'error' });
      return;
    }
    
    try {
      await update(
        'analyses',
        { id: record.id, data: { status: 'approved' }, previousData: record },
        {
          onSuccess: () => {
            notify('Analysis approved', { type: 'success' });
            refresh();
          },
          onError: (error: Error) => {
            notify(`Error: ${error.message}`, { type: 'error' });
          },
        }
      );
    } catch (error: any) {
      notify(`Error: ${error.message}`, { type: 'error' });
    }
  };

  return (
    <TopToolbar>
      <Button label="Approve" color="success" onClick={handleApprove} disabled={isLoading}>
        <CheckIcon />
      </Button>
    </TopToolbar>
  );
};

export const AnalysisShow = (props: any) => (
  <Show {...props} actions={<AnalysisShowActions />}>
    <SimpleShowLayout>
      <TextField source="id" />
      <TextField source="customerName" />
      <DateField source="submissionDate" />
      <TextField source="programmingLanguage" />
      <TextField source="summary" />
      <TextField source="status" />
    </SimpleShowLayout>
  </Show>
);
