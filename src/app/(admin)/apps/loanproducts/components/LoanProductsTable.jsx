import ReactTable from "@/components/Table";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import {
  deleteLoanProduct,
  toggleLoanProductStatus,
} from "@/helpers/loanProductsApi";

const handleDelete = async (id, refresh) => {
  if (window.confirm("Are you sure you want to delete this loan product?")) {
    await deleteLoanProduct(id);
    alert("Loan product deleted!");
    refresh();
  }
};

const handleToggleStatus = async (id, refresh) => {
  await toggleLoanProductStatus(id);
  alert("Status toggled!");
  refresh();
};

const columns = (refresh, onEdit) => [
    {header: "ID", accessorKey: "id" },
  { header: "Name", accessorKey: "name" },
  { header: "Description", accessorKey: "description" },
  { header: "Min Amount", accessorKey: "min_amount" },
  { header: "Max Amount", accessorKey: "max_amount" },
  { header: "Interest Rate (%)", accessorKey: "interest_rate" },
  { header: "Tenure (Months)", accessorKey: "tenure_months" },
  {
    header: "Status",
    cell: ({ row: { original } }) => (
      <span
        className={`badge ${original.status ? "bg-success" : "bg-danger"}`}
        style={{ cursor: "pointer" }}
        onClick={() => handleToggleStatus(original.id, refresh)}
      >
        {original.status ? "Active" : "Inactive"}
      </span>
    ),
  },
  {
    header: "Actions",
    cell: ({ row: { original } }) => (
      <>
        <button
          className="btn btn-sm btn-soft-secondary me-1"
          onClick={() => onEdit(original)}
        >
          <IconifyIcon icon="bx:edit" />
        </button>
        <button
          className="btn btn-sm btn-soft-danger"
          onClick={() => handleDelete(original.id, refresh)}
        >
          <IconifyIcon icon="bx:trash" />
        </button>
      </>
    ),
  },
];

const LoanProductsTable = ({ products, refresh, onEdit }) => {
  return (
    <ReactTable
      columns={columns(refresh, onEdit)}
      data={products}
      pageSize={10}
      showPagination
      tableClass="text-nowrap mb-0"
      theadClass="bg-light bg-opacity-50"
    />
  );
};

export default LoanProductsTable;
