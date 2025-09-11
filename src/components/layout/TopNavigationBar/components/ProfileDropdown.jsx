import { Link } from 'react-router-dom';
import { Dropdown, DropdownDivider, DropdownHeader, DropdownItem, DropdownMenu, DropdownToggle } from 'react-bootstrap';
import IconifyIcon from '@/components/wrappers/IconifyIcon';
import avatar1 from '@/assets/images/users/avatar-1.png';
const ProfileDropdown = () => {
  return <Dropdown className="topbar-item" align={'end'}>
      <DropdownToggle as="button" type="button" className="topbar-button content-none" id="page-header-user-dropdown" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
        <span className="d-flex align-items-center">
          <img className="rounded-circle" width={32} height={32} src={avatar1} alt="avatar-3" />
        </span>
      </DropdownToggle>
      <DropdownMenu>
      
    
        <DropdownDivider className="dropdown-divider my-1" />
        <DropdownItem as={Link} className="text-danger" to="/auth/logout">
        <IconifyIcon icon="bx:log-out" className="fs-18 align-middle me-1" />
        <span className="align-middle">Logout</span>
      </DropdownItem>
      </DropdownMenu>
    </Dropdown>;
};
export default ProfileDropdown;