import { Box } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';

export default function HeroesTable({
  rows,
  loading,
  onRowClick,
  page,
  pageSize,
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
        paginationModel={{ page, pageSize }}
        onPaginationModelChange={onPageChange}
        pageSizeOptions={[pageSize]}
        disableRowSelectionOnClick
      />
    </Box>
  );
}
