import { Link } from 'react-router-dom';
import ReactTable from '@/components/Table';
import IconifyIcon from '@/components/wrappers/IconifyIcon';

const columns = [
  {
    header: 'Full Name',
    accessorKey: 'full_name',
  },
  {
    header: 'Email',
    accessorKey: 'email',
  },
  {
    header: 'Phone',
    accessorKey: 'phone',
  },
  {
    header: 'Created At',
    accessorKey: 'created_at',
    cell: ({ row: { original: { created_at } } }) => new Date(created_at).toLocaleString(),
  },
  {
    header: 'Action',
    cell: ({ row: { original: user } }) => (
      <>
        <button type="button" className="btn btn-sm btn-soft-secondary me-1">
          <IconifyIcon icon="bx:edit" className="fs-18" />
        </button>
        <button type="button" className="btn btn-sm btn-soft-danger">
          <IconifyIcon icon="bx:trash" className="fs-18" />
        </button>
      </>
    )
  }
];

const UsersListTable = ({ users }) => {
  const pageSizeList = [2, 5, 10, 20, 50];
  return (
    <ReactTable
      columns={columns}
      data={users}
      rowsPerPageList={pageSizeList}
      pageSize={10}
      tableClass="text-nowrap mb-0"
      theadClass="bg-light bg-opacity-50"
      showPagination
    />
  );
};

export default UsersListTable;
