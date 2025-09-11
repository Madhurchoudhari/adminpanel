import { useEffect, useState } from "react";
import { Card, CardBody, Col, Row } from "react-bootstrap";
import PageBreadcrumb from "@/components/layout/PageBreadcrumb";
import PageMetaData from "@/components/PageTitle";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import UsersListTable from "../usermanagement/components/UsersListTable";
import { getAllUsers, createUser, updateUser } from "@/helpers/userApi";
import UserDialog from "../usermanagement/components/UserDialog";

const Users = () => {
  const [usersList, setUsersList] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showDialog, setShowDialog] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const fetchData = async () => {
    const users = await getAllUsers();
    setUsersList(users);
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Filtered list by search
  const filteredUsers = usersList.filter(
    (user) =>
      user.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Open add dialog
  const handleAddUser = () => {
    setEditingUser(null);
    setShowDialog(true);
  };

  // Open edit dialog
  const handleEditUser = (user) => {
    setEditingUser(user);
    setShowDialog(true);
  };

  // Submit create/update user
  const handleSubmit = async (formData) => {
    if (editingUser) {
      await updateUser(editingUser.id, formData);
      alert("User updated successfully!");
    } else {
      await createUser(formData);
      alert("User created successfully!");
    }
    setShowDialog(false);
    fetchData();
  };

  return (
    <>
      <PageMetaData title="Users List" />
      <PageBreadcrumb title="Users List" subName="Admin" />
      <Row>
        <Col>
          <Card>
            <CardBody>
              <div className="d-flex flex-wrap justify-content-between gap-3">
                <div className="search-bar d-flex align-items-center">
                  <span>
                    <IconifyIcon icon="bx:search-alt" className="mb-1 me-2" />
                  </span>
                  <input
                    type="search"
                    className="form-control"
                    placeholder="Search by name or email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div>
                  <button
                    onClick={handleAddUser}
                    className="btn btn-primary d-flex align-items-center"
                  >
                    <IconifyIcon icon="bx:plus" className="me-1" />
                    Add User
                  </button>
                </div>
              </div>
            </CardBody>
            <div>
              {usersList && (
                <UsersListTable
                  users={filteredUsers}
                  refreshUsers={fetchData}
                  onEdit={handleEditUser}
                />
              )}
            </div>
          </Card>
        </Col>
      </Row>

      {/* User Add/Edit Dialog */}
      <UserDialog
        show={showDialog}
        onClose={() => setShowDialog(false)}
        onSubmit={handleSubmit}
        user={editingUser}
      />
    </>
  );
};

export default Users;
