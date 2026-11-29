import { Outlet } from 'react-router-dom';

const InventoryDashboard = () => {
  return (
    <div className="min-w-0">
      <Outlet />
    </div>
  );
};

export default InventoryDashboard;