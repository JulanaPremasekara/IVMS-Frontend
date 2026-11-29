import { lazy, Suspense } from "react";
import { createBrowserRouter, Outlet, Navigate } from "react-router-dom";
import MainLayout from "./components/MainLayout";
import NotFound from "./components/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";
import PlaceholderPage from "./components/PlaceholderPage";

const Login = lazy(() => import("./components/Login"));
const ProcurementHub = lazy(() => import("./features/procurement/pages/ProcurementHub"));
const ProcurementShipment = lazy(() => import("./features/procurement/pages/ProcurementShipment"));
const ProcurementLayout = lazy(() => import("./features/procurement/pages/ProcurementLayout"));
const ProcurementCreatePurchaseOrder = lazy(() => import("./features/procurement/pages/ProcurementCreatePurchaseOrder"));
const ProcurementManagePurchaseOrders = lazy(() => import("./features/procurement/pages/ProcurementManagePurchaseOrders"));
const ProcurementReceiveGoods = lazy(() => import("./features/procurement/pages/ProcurementReceiveGoods"));
const SupplierPortal = lazy(() => import("./features/suppliers/pages/SupplierPortal"));
const ManageVendors = lazy(() => import("./features/suppliers/pages/ManageVendors"));
const RegisterVendor = lazy(() => import("./features/suppliers/pages/RegisterVendor"));
const VendorAnalytics = lazy(() => import("./features/suppliers/pages/VendorAnalytics"));
const VendorDirectory = lazy(() => import("./features/suppliers/pages/VendorDirectory"));
const InventoryHub = lazy(() => import("./features/inventory/pages/InventoryHub"));
const InventoryHubRegister = lazy(() => import("./features/inventory/pages/InventoryHub_Register"));
const InventoryHubModify = lazy(() => import("./features/inventory/pages/InventoryHub_Modify"));
const InventoryHubArchive = lazy(() => import("./features/inventory/pages/InventoryHub_Archive"));
const FinancialLedger = lazy(() => import("./features/financial/pages/FinancialLedger"));
const FinancialReports = lazy(() => import("./features/financial/pages/FinancialReports"));
const InventoryDashboard = lazy(() => import("./features/inventory/pages/InventoryDashboard"));
const InventoryHubSearch = lazy(() => import("./features/inventory/pages/InventoryHub_Search"));
const DashboardContent = lazy(() => import("./features/inventory/pages/DashboardContent"));
const SalesEngine = lazy(() => import("./features/sales/pages/SalesEngine"));
const AdminControl = lazy(() => import("./features/admin/pages/Admincontrol"));
const UserManagement = lazy(() => import("./features/admin/pages/Usermanagement"));
const AuditLogs = lazy(() => import("./features/admin/pages/Auditlogs"));
const AdminOperations = lazy(() => import("./features/admin/pages/Adminoperations"));
const SecurityAccessControl = lazy(() => import("./features/admin/pages/Securityaccesscontrol"));

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <Suspense fallback={<div className="flex min-h-48 items-center justify-center text-sm text-slate-500" role="status">Loading page...</div>}><Login /></Suspense>
  },
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <Navigate to="/login" replace />}, // Default route redirects to login    
      {
  path: "inventory",
  element: <InventoryDashboard />,
  children: [
    {
      index: true, // This makes DashboardContent the default view
      element: <DashboardContent />
    },
    {
      path: "register", // Matches /inventory/register
      element: <ProtectedRoute allowedRoles={["Inventory Manager"]}><InventoryHubRegister /></ProtectedRoute>
    },
    {
      path: "modify", // Matches /inventory/modify
      element: <ProtectedRoute allowedRoles={["Inventory Manager"]}><InventoryHubModify /></ProtectedRoute>
    },
    {
      path: "archive", // Matches /inventory/archive
      element: <ProtectedRoute allowedRoles={["Inventory Manager"]}><InventoryHubArchive /></ProtectedRoute>
    },
    {
      path: "inventoryHub",
      element: <ProtectedRoute allowedRoles={["Inventory Manager"]}><InventoryHub /></ProtectedRoute>
    },
  ]
},
      {
        path:"search",
        element:<ProtectedRoute allowedRoles={["Inventory Manager"]}><InventoryHubSearch/></ProtectedRoute>
      },

      // 2. Procurement Module Routes
      {
        path: "procurement",
        element: <ProtectedRoute allowedRoles={["Procurement Officer"]}><ProcurementLayout /></ProtectedRoute>, 
        children: [
          {
            index: true,
            element: <ProcurementHub />
          },
          {
            path: "track-shipments",
            element: <ProcurementShipment />
          },
          {
            path: "create-purchase-order",
            element: <ProcurementCreatePurchaseOrder />
          },
          {
            path: "manage-purchase-orders",
            element: <ProcurementManagePurchaseOrders />
          },
          {
            path: "receive-goods",
            element: <ProcurementReceiveGoods />
          }
        ]
      },

      // 3. Financial Module Routes
      {
        path: "financial-ledger",
        element: <ProtectedRoute allowedRoles={["Finance Manager"]}><FinancialLedger /></ProtectedRoute>
      },
      {
        path: "financial-reports",
        element: <ProtectedRoute allowedRoles={["Finance Manager"]}><FinancialReports /></ProtectedRoute>
      },

      {
        path: "admin", // Matches the path in your Sidebar
        element: <ProtectedRoute allowedRoles={[]}><AdminControl /></ProtectedRoute>
      },

      {
        path: "admin/users", 
        element: <ProtectedRoute allowedRoles={[]}><UserManagement /></ProtectedRoute>
      },

      {
        path: "admin/audit", 
        element: <ProtectedRoute allowedRoles={[]}><AuditLogs /></ProtectedRoute>
      },

      {
        path: "admin/operations", 
        element: <ProtectedRoute allowedRoles={[]}><AdminOperations /></ProtectedRoute>
      },
      {
        path: "admin/security", 
        element: <ProtectedRoute allowedRoles={[]}><SecurityAccessControl /></ProtectedRoute>
      },

      {
        path: "supplier",
        element: <ProtectedRoute allowedRoles={["Procurement Officer"]}><div className="w-full h-full"><Outlet /></div></ProtectedRoute>, // This allows child routes like /manage to render
        children: [
          {
            index: true, // This is /supplier
            element: <SupplierPortal />
          },
          {
            path: "manage", // This is /supplier/manage
            element: <ManageVendors />
          },
          { path: "register", 
            element: <RegisterVendor /> 
          },

          { path: "analytics", 
            element: <VendorAnalytics />
          },

          { path: "directory",
            element: <VendorDirectory /> }

        ]
      },

      {
        path: "sales",
        element: <ProtectedRoute allowedRoles={["Sales Representative"]}><SalesEngine /></ProtectedRoute>
      },
      {
        path: "inventory",
        element: <PlaceholderPage title="Inventory Hub" icon="📦" description="Manage your inventory and stock levels" />
      },
      {
        path: "search",
        element: <PlaceholderPage title="Inventory Search" icon="🔍" description="Search and track inventory items" />
      },
      {
        path: "supplier",
        element: <PlaceholderPage title="Supplier Portal" icon="👥" description="Collaborate with your suppliers" />
      },
      {
        path: "audit",
        element: <PlaceholderPage title="Audit Trail" icon="📋" description="Monitor system activities and changes" />
      },
      {
        path: "user-management",
        element: <ProtectedRoute allowedRoles={[]}><PlaceholderPage title="System Settings" icon="⚙️" description="Configure system preferences" /></ProtectedRoute>
      },
      { path: '*', element: <NotFound /> }

      
    ]
  }

]);
 