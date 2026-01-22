import { Box } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';

export default function HeroesTable({
  rows,
  loading,
  onRowClick,
  page,
  totalCount,
  onPageChange,
}) {
  const columns = [
    { field: 'id', headerName: 'id', width: 90 },
    { field: 'name', headerName: 'name', flex: 1, minWidth: 200 },
    { field: 'status', headerName: 'status', width: 140 },
  ];

  return (
    <Box sx={{ height: 520, width: '100%', minWidth: 0 }}>
      <DataGrid
        rows={rows}
        columns={columns}
        loading={loading}
        onRowClick={onRowClick}
        rowCount={totalCount}
        paginationMode='server'
        paginationModel={{ page, pageSize: 20 }}
        onPaginationModelChange={onPageChange}
        pageSizeOptions={[20]}
        sx={(theme) => ({
          border: 'none',

          '& .MuiDataGrid-columnHeaders': {
            backgroundColor:
              theme.palette.mode === 'dark'
                ? theme.palette.grey[900]
                : theme.palette.grey[200],
          },

          '& .MuiDataGrid-row': {
            backgroundColor:
              theme.palette.mode === 'dark'
                ? theme.palette.grey[800]
                : theme.palette.grey[50],
          },

          '& .MuiDataGrid-row:hover': {
            backgroundColor:
              theme.palette.mode === 'dark'
                ? theme.palette.grey[700]
                : theme.palette.grey[200],
          },

          '& .MuiDataGrid-footerContainer': {
            backgroundColor:
              theme.palette.mode === 'dark'
                ? theme.palette.grey[900]
                : theme.palette.grey[100],
          },
          '& .MuiDataGrid-cell:focus, & .MuiDataGrid-cell:focus-within': {
            outline: 'none',
          },
          '& .MuiDataGrid-columnHeader:focus, & .MuiDataGrid-columnHeader:focus-within':
            {
              outline: 'none',
            },
        })}
      />
    </Box>
  );
}
