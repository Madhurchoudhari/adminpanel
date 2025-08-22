import { Button } from 'react-bootstrap';
import IconifyIcon from '@/components/wrappers/IconifyIcon';

const UserDetailView = ({ user }) => {
  const {
    full_name,
    email,
    phone,
    dob,
    gender,
    address,
    city,
    state,
    pincode,
    created_at,
    employment_status,
    monthly_income,
    bank_account_number,
    ifsc_code,
  } = user;

  return (
    <div className="ps-xl-3 mt-3 mt-xl-0 border p-3 rounded shadow-sm">
      <h4 className="mb-2">{full_name}</h4>
      <p className="text-muted mb-1">
        <IconifyIcon icon="bx:envelope" className="me-2 text-primary" /> {email || 'N/A'}
      </p>
      <p className="text-muted mb-1">
        <IconifyIcon icon="bx:phone" className="me-2 text-primary" /> {phone || 'N/A'}
      </p>
      <p className="text-muted mb-1">
        <IconifyIcon icon="bx:calendar" className="me-2 text-primary" /> {dob ? new Date(dob).toLocaleDateString() : 'N/A'}
      </p>
      <p className="text-muted mb-1">
        <IconifyIcon icon="bx:user" className="me-2 text-primary" /> {gender || 'N/A'}
      </p>
      <p className="text-muted mb-1">
        <IconifyIcon icon="bx:map" className="me-2 text-primary" /> {city || ''} {state || ''} {pincode || ''}
      </p>
      <p className="text-muted mb-1">
        <IconifyIcon icon="bx:briefcase" className="me-2 text-primary" /> {employment_status || 'N/A'}
      </p>
      <p className="text-muted mb-1">
        <IconifyIcon icon="bx:money" className="me-2 text-primary" /> {monthly_income ? `₹${monthly_income}` : 'N/A'}
      </p>
      <p className="text-muted mb-1">
        <IconifyIcon icon="bx:bank" className="me-2 text-primary" /> {bank_account_number || 'N/A'} / {ifsc_code || 'N/A'}
      </p>
      <p className="text-muted mb-3">
        <IconifyIcon icon="bx:calendar-check" className="me-2 text-primary" /> Joined: {new Date(created_at).toLocaleString()}
      </p>

      <div className="d-flex gap-2">
        <Button variant="primary">
          <IconifyIcon icon="bx:edit" className="fs-18 me-1" />
          Edit
        </Button>
        <Button variant="danger">
          <IconifyIcon icon="bx:trash" className="fs-18 me-1" />
          Delete
        </Button>
      </div>
    </div>
  );
};

export default UserDetailView;
