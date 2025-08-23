import { useEffect, useState } from "react";
import { Card, CardBody, Col } from "react-bootstrap";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import {
  getAllLoanProducts,
  createLoanProduct,
  updateLoanProduct,
} from "@/helpers/loanProductsApi";
import LoanProductsTable from "./LoanProductsTable";
import LoanProductDialog from "./LoanProductDialog";

const LoanProductsApp = () => {
  const [loanProducts, setLoanProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showDialog, setShowDialog] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const fetchData = async () => {
    const data = await getAllLoanProducts();
    setLoanProducts(data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filteredProducts = loanProducts.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (p.description && p.description.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleAdd = () => {
    setEditingProduct(null);
    setShowDialog(true);
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setShowDialog(true);
  };

  const handleSubmit = async (formData) => {
    if (editingProduct) {
      await updateLoanProduct(editingProduct.id, formData);
      alert("Loan product updated!");
    } else {
      await createLoanProduct(formData);
      alert("Loan product created!");
    }
    setShowDialog(false);
    fetchData();
  };

  return (
    <Col>
      <Card>
        <CardBody>
          <div className="d-flex justify-content-between align-items-center mb-3">
            <div className="search-bar d-flex align-items-center">
              <IconifyIcon icon="bx:search-alt" className="me-2" />
              <input
                type="text"
                className="form-control"
                placeholder="Search loan product..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button className="btn btn-primary" onClick={handleAdd}>
              <IconifyIcon icon="bx:plus" className="me-1" />
              Add Loan Product
            </button>
          </div>
          <LoanProductsTable
            products={filteredProducts}
            refresh={fetchData}
            onEdit={handleEdit}
          />
        </CardBody>
      </Card>

      <LoanProductDialog
        show={showDialog}
        onClose={() => setShowDialog(false)}
        onSubmit={handleSubmit}
        product={editingProduct}
      />
    </Col>
  );
};

export default LoanProductsApp;
