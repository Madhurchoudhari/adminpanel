import ReactTable from "@/components/Table";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import { deleteUser } from "@/helpers/userApi";

const handleDelete = async (id, refreshUsers) => {
  if (window.confirm("Are you sure you want to delete this user?")) {
    const res = await deleteUser(id);
    if (res) {
      alert("User deleted successfully!");
      refreshUsers();
    } else {
      alert("Failed to delete user.");
    }
  }
};

const columns = (refreshUsers, onEdit) => [
  {
    header: "Full Name",
    accessorKey: "full_name",
  },
  {
    header: "Email",
    accessorKey: "email",
  },
  {
    header: "Phone",
    accessorKey: "phone",
  },
  {
    header: "Created At",
    accessorKey: "created_at",
    cell: ({ row: { original: { created_at } } }) =>
      new Date(created_at).toLocaleString(),
  },
  {
    header: "Action",
    cell: ({ row: { original: user } }) => (
      <>
        <button
          type="button"
          className="btn btn-sm btn-soft-secondary me-1"
          onClick={() => onEdit(user)}
        >
          <IconifyIcon icon="bx:edit" className="fs-18" />
        </button>
        <button
          type="button"
          className="btn btn-sm btn-soft-danger"
          onClick={() => handleDelete(user.id, refreshUsers)}
        >
          <IconifyIcon icon="bx:trash" className="fs-18" />
        </button>
      </>
    ),
  },
];

const UsersListTable = ({ users, refreshUsers, onEdit }) => {
  const pageSizeList = [2, 5, 10, 20, 50];
  return (
    <ReactTable
      columns={columns(refreshUsers, onEdit)}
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
