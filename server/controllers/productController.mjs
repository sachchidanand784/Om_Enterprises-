import { findProductBySlugOrId, listProducts } from '../models/productModel.mjs';
import { sendJson } from '../middleware/http.mjs';

export function handleListProducts(req, res, db, url, startTime) {
  const products = listProducts(db, {
    category: url.searchParams.get('category'),
    filter: url.searchParams.get('filter'),
    search: url.searchParams.get('q') || '',
  });
  return sendJson(req, res, 200, { products }, startTime);
}

export function handleGetProduct(req, res, db, slug, startTime) {
  const product = findProductBySlugOrId(db, slug);
  if (!product) {
    return sendJson(req, res, 404, { error: 'Product not found' }, startTime);
  }
  return sendJson(req, res, 200, { product }, startTime);
}
