import { getDatabaseStatus } from '../config/database.mjs';
import { countProducts } from '../models/productModel.mjs';
import { countOrders } from '../models/orderModel.mjs';
import { getSettingsMap } from '../models/settingsModel.mjs';
import { handleGetProduct, handleListProducts } from '../controllers/productController.mjs';
import { handleCreateOrder, handleGetOrder } from '../controllers/orderController.mjs';
import {
  handleAdminCreateProduct,
  handleAdminDeleteProduct,
  handleAdminLogin,
  handleAdminLogout,
  handleAdminOrderStatus,
  handleAdminOverview,
  handleAdminUpdateProduct,
  handleAdminUpdateSettings,
  handleAdminUpload,
} from '../controllers/adminController.mjs';
import { sendJson } from '../middleware/http.mjs';

export async function routeApiRequest(req, res, db, url, startTime) {
  const { pathname } = url;

  // Health & DB readiness
  if (req.method === 'GET' && pathname === '/api/health') {
    const { total: productCount } = countProducts(db);
    const orderCount = countOrders(db);
    return sendJson(
      req,
      res,
      200,
      { ok: true, database: getDatabaseStatus(), productCount, orderCount },
      startTime,
    );
  }

  // Public Store Settings
  if (req.method === 'GET' && pathname === '/api/settings') {
    return sendJson(req, res, 200, getSettingsMap(db), startTime);
  }

  // Products
  if (req.method === 'GET' && pathname === '/api/products') {
    return handleListProducts(req, res, db, url, startTime);
  }
  if (req.method === 'GET' && pathname.startsWith('/api/products/')) {
    const slug = decodeURIComponent(pathname.replace('/api/products/', ''));
    return handleGetProduct(req, res, db, slug, startTime);
  }

  // Orders
  if (req.method === 'POST' && pathname === '/api/orders') {
    return handleCreateOrder(req, res, db, startTime);
  }
  if (req.method === 'GET' && pathname.startsWith('/api/orders/')) {
    const orderId = decodeURIComponent(pathname.replace('/api/orders/', ''));
    return handleGetOrder(req, res, db, orderId, startTime);
  }

  // Admin Auth
  if (req.method === 'POST' && pathname === '/api/admin/login') {
    return handleAdminLogin(req, res, startTime);
  }
  if (req.method === 'POST' && pathname === '/api/admin/logout') {
    return handleAdminLogout(req, res, startTime);
  }

  // Admin Dashboard & Settings
  if (req.method === 'GET' && pathname === '/api/admin/overview') {
    return handleAdminOverview(req, res, db, startTime);
  }
  if (req.method === 'PUT' && pathname === '/api/admin/settings') {
    return handleAdminUpdateSettings(req, res, db, startTime);
  }

  // Admin Order Status
  if (req.method === 'PATCH' && /^\/api\/admin\/orders\/[^/]+\/status$/.test(pathname)) {
    const orderId = decodeURIComponent(pathname.split('/')[4] || '');
    return handleAdminOrderStatus(req, res, db, orderId, startTime);
  }

  // Admin Uploads & Products CRUD
  if (req.method === 'POST' && pathname === '/api/admin/upload') {
    return handleAdminUpload(req, res, startTime);
  }
  if (req.method === 'POST' && pathname === '/api/admin/products') {
    return handleAdminCreateProduct(req, res, db, startTime);
  }
  if (req.method === 'PATCH' && pathname.startsWith('/api/admin/products/')) {
    const id = decodeURIComponent(pathname.replace('/api/admin/products/', ''));
    return handleAdminUpdateProduct(req, res, db, id, startTime);
  }
  if (req.method === 'DELETE' && pathname.startsWith('/api/admin/products/')) {
    const id = decodeURIComponent(pathname.replace('/api/admin/products/', ''));
    return handleAdminDeleteProduct(req, res, db, id, startTime);
  }

  return sendJson(req, res, 404, { error: `API route not found: ${pathname}` }, startTime);
}
