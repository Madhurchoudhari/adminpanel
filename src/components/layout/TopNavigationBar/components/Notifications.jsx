import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button, Col, Dropdown, DropdownItem, DropdownMenu, DropdownToggle, Row } from "react-bootstrap";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import SimplebarReactClient from "@/components/wrappers/SimplebarReactClient";
import axios from "axios";

const NotificationItem = ({ from, content, onClick }) => {
  return (
    <DropdownItem
      onClick={onClick}
      className="py-3 border-bottom text-wrap cursor-pointer"
    >
      <div className="d-flex">
        <div className="flex-shrink-0">
          <div className="avatar-sm me-2">
            <span className="avatar-title bg-soft-info text-info fs-20 rounded-circle">
              {from ? from.charAt(0).toUpperCase() : "N"}
            </span>
          </div>
        </div>
        <div className="flex-grow-1">
          <p className="mb-0 fw-semibold">{from || "System"}</p>
          <p className="mb-0 text-wrap">{content}</p>
        </div>
      </div>
    </DropdownItem>
  );
};

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const res = await axios.get(
          "https://admin-api.sjamicrofoundation.com/api/notifications/get_all", {
    withCredentials: true,
  }
        );
        const unread = res.data.notifications.filter(
          (n) => n.read_status === false
        );
        setNotifications(unread);
      } catch (err) {
        console.error("Error fetching notifications:", err);
      }
    };

    fetchNotifications();
  }, []);

  return (
    <Dropdown className="topbar-item" align={"end"}>
      <DropdownToggle
        as="button"
        className="content-none topbar-button position-relative"
        aria-haspopup="true"
      >
        <IconifyIcon
          icon="iconamoon:notification-duotone"
          className="fs-24 align-middle"
        />
        {notifications.length > 0 && (
          <span className="position-absolute topbar-badge fs-10 translate-middle badge bg-danger rounded-pill">
            {notifications.length}
            <span className="visually-hidden">unread messages</span>
          </span>
        )}
      </DropdownToggle>

      <DropdownMenu className="py-0 dropdown-lg">
        <div className="p-3 border-top-0 border-start-0 border-end-0 border-dashed border">
          <Row className="align-items-center">
            <Col>
              <h6 className="m-0 fs-16 fw-semibold"> Notifications</h6>
            </Col>
            <Col xs="auto">
              <Link to="" className="text-dark text-decoration-underline">
                <small>Clear All</small>
              </Link>
            </Col>
          </Row>
        </div>

        <SimplebarReactClient style={{ maxHeight: 280 }}>
          {notifications.length > 0 ? (
            notifications.map((notification, idx) => (
              <NotificationItem
                key={idx}
                from={notification.type}
                content={notification.message}
                onClick={() => navigate("/apps/notifications")}
              />
            ))
          ) : (
            <p className="text-center p-3 mb-0">No unread notifications</p>
          )}
        </SimplebarReactClient>

        <div className="text-center py-3">
          <Button
            size="sm"
            variant="primary"
            className="icons-center"
            onClick={() => navigate("/apps/notifications")}
          >
            View All Notifications
            <IconifyIcon icon="bx:right-arrow-alt" className="ms-2" />
          </Button>
        </div>
      </DropdownMenu>
    </Dropdown>
  );
};

export default Notifications;
