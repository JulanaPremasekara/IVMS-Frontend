const PAGE_TITLES = {
  '/': 'Dashboard',
  '/login': 'Sign In',
  '/inventory': 'Inventory Dashboard',
  '/inventory/register': 'Register Inventory',
  '/inventory/modify': 'Modify Inventory',
  '/inventory/archive': 'Archive Inventory',
  '/inventory/inventoryHub': 'Inventory Hub',
  '/search': 'Inventory Search',
  '/procurement': 'Procurement Hub',
  '/procurement/track-shipments': 'Track Shipments',
  '/procurement/create-purchase-order': 'Create Purchase Order',
  '/procurement/manage-purchase-orders': 'Manage Purchase Orders',
  '/procurement/receive-goods': 'Receive Goods',
  '/financial-ledger': 'Financial Ledger',
  '/financial-reports': 'Financial Reports',
  '/admin': 'Admin Control',
  '/admin/users': 'User Management',
  '/admin/audit': 'Audit Logs',
  '/admin/operations': 'Admin Operations',
  '/admin/security': 'Security & Access Control',
  '/supplier': 'Supplier Portal',
  '/supplier/manage': 'Manage Vendors',
  '/supplier/register': 'Register Vendor',
  '/supplier/analytics': 'Vendor Analytics',
  '/supplier/directory': 'Vendor Directory',
  '/sales': 'Sales Engine',
  '/inventoryHub': 'Inventory Hub',
  '/audit': 'Audit Trail',
  '/user-management': 'System Settings',
};

export const getPageTitle = (pathname) => {
  const title = PAGE_TITLES[pathname] || (pathname === '*' ? 'Page Not Found' : null);
  return `${title || 'Page Not Found'} | Cognitive IVMS`;
};
