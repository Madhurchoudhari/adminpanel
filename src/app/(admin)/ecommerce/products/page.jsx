import { useEffect, useState } from 'react';
import { Card, CardBody, Col, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import PageBreadcrumb from '@/components/layout/PageBreadcrumb';
import PageMetaData from '@/components/PageTitle';
import IconifyIcon from '@/components/wrappers/IconifyIcon';
import UsersListTable from './components/UsersListTable';
import { getAllUsers } from './getAllUsers'; 

const Users = () => {
  const [usersList, setUsersList] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const users = await getAllUsers();
      setUsersList(users);
    };
    fetchData();
  }, []);

  return (
    <>
      <PageMetaData title="Users List" />
      <PageBreadcrumb title="Users List" subName="Admin" />
      <Row>
        <Col>
          <Card>
            <CardBody>
              <div className="d-flex flex-wrap justify-content-between gap-3">
                <div className="search-bar">
                  <span>
                    <IconifyIcon icon="bx:search-alt" className="mb-1" />
                  </span>
                  <input type="search" className="form-control" id="search" placeholder="Search ..." />
                </div>
                <div>
                  <Link to="/admin/users/create" className="btn btn-primary d-flex align-items-center">
                    <IconifyIcon icon="bx:plus" className="me-1" />
                    Add User
                  </Link>
                </div>
              </div>
            </CardBody>
            <div>
              {usersList && <UsersListTable users={usersList} />}
            </div>
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default Users;
