import { useUpdateMany, useListContext, useNotify, useRefresh, Button } from 'react-admin';
import CheckIcon from '@mui/icons-material/Check';

export const BulkApproveButton = () => {
  const { selectedIds } = useListContext();
  const notify = useNotify();
  const refresh = useRefresh();
  const [updateMany, { isLoading }] = useUpdateMany(
    'analyses',
    { ids: selectedIds, data: { status: 'approved' } },
    {
      onSuccess: () => {
        notify('Analyses approved', { type: 'success' });
        refresh();
      },
      onError: (error: Error) => {
        notify(`Error: ${error.message}`, { type: 'error' });
      },
    }
  );

  const handleClick = () => {
    updateMany();
  };

  return (
    <Button label="Approve Selected" onClick={handleClick} disabled={isLoading}>
      <CheckIcon />
    </Button>
  );
};
