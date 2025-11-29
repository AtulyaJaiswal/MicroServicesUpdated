# Frontend Setup Guide

## Quick Start

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

## Prerequisites

Before starting the frontend, ensure:

1. **Backend services are running**
   - API Gateway should be running on port 3008
   - All microservices should be operational
   - MongoDB should be running
   - RabbitMQ should be running (for order processing)

2. **Start backend services:**
   ```bash
   # From the root directory
   npm run dev
   ```

## Testing the Application

### 1. Register a New User

1. Navigate to `http://localhost:5173`
2. Click "Sign Up" in the navbar
3. Fill in the registration form:
   - Name: Your Name
   - Email: user@example.com
   - Password: password123
   - Confirm Password: password123
4. Click "Create Account"

### 2. Browse Products

1. Click "Products" in the navbar
2. Use search and category filters
3. Click on any product to view details

### 3. Add to Cart

1. On product detail page, select quantity
2. Click "Add to Cart"
3. View cart by clicking the cart icon in navbar

### 4. Checkout

1. In cart, click "Proceed to Checkout"
2. Fill in shipping information
3. Click "Place Order"
4. Order will be processed asynchronously via saga pattern

### 5. View Orders

1. Click on your name in navbar
2. Select "Dashboard"
3. View all your orders with status updates

## Admin Access

### Create Admin User

To access admin features, register with email: `admin@shop.com`

```
Email: admin@shop.com
Password: admin123
```

Or modify the admin check in `src/components/Layout/ProtectedRoute.jsx` and `src/components/Layout/Navbar.jsx`

### Admin Features

1. **Admin Dashboard** - `/admin`
   - Overview statistics
   - Quick access to management pages

2. **Manage Products** - `/admin/products`
   - Add new products
   - Edit existing products
   - Delete products

3. **Manage Inventory** - `/admin/inventory`
   - Update stock quantities
   - View stock status (In Stock, Low Stock, Out of Stock)

4. **View Orders** - `/admin/orders`
   - Filter orders by status
   - View order details
   - Monitor saga status (stock and payment)

## API Configuration

The frontend uses Vite proxy to connect to the backend:

```javascript
// vite.config.js
server: {
  port: 5173,
  proxy: {
    '/api': {
      target: 'http://localhost:3008',
      changeOrigin: true,
      rewrite: (path) => path.replace(/^\/api/, ''),
    },
  },
}
```

All API calls are made to `/api/*` which proxies to `http://localhost:3008/*`

## Troubleshooting

### Port Already in Use

If port 5173 is already in use:

```bash
# Kill the process using the port
# Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Or change the port in vite.config.js
server: {
  port: 3000, // Change to any available port
}
```

### API Connection Issues

1. Verify API Gateway is running on port 3008
2. Check browser console for CORS errors
3. Ensure all backend services are running

### Authentication Issues

1. Clear localStorage: `localStorage.clear()`
2. Clear cookies and cache
3. Try registering a new user

### Cart Not Loading

1. Ensure user is logged in
2. Check if cart service is running
3. Verify MongoDB connection

### Orders Not Processing

1. Check if RabbitMQ is running
2. Verify order service is running
3. Check inventory service for stock
4. Check payment service logs

## Development Tips

### Hot Module Replacement (HMR)

Vite provides fast HMR. Changes to React components will reflect immediately without full page reload.

### Redux DevTools

Install Redux DevTools browser extension to inspect state changes:
- Chrome: https://chrome.google.com/webstore/detail/redux-devtools
- Firefox: https://addons.mozilla.org/en-US/firefox/addon/reduxdevtools/

### React Developer Tools

Install React Developer Tools for component inspection:
- Chrome: https://chrome.google.com/webstore/detail/react-developer-tools
- Firefox: https://addons.mozilla.org/en-US/firefox/addon/react-devtools/

## Building for Production

```bash
# Build the application
npm run build

# Preview the production build
npm run preview
```

The build output will be in the `dist` directory.

## Common Issues

### Issue: "Cannot find module" errors

**Solution:**
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: Tailwind styles not working

**Solution:**
1. Ensure `index.css` is imported in `main.jsx`
2. Check `tailwind.config.js` content paths
3. Restart dev server

### Issue: 404 on page refresh

**Solution:** This is expected in development. Vite handles routing. In production, configure your server to serve `index.html` for all routes.

## Next Steps

1. **Add Image Upload** - Integrate image upload for products
2. **Add Reviews** - Implement product reviews and ratings
3. **Add Wishlist** - Allow users to save favorite products
4. **Add Search Suggestions** - Implement autocomplete for search
5. **Add Order Tracking** - Real-time order status updates
6. **Add Payment Integration** - Integrate Razorpay/Stripe
7. **Add Email Notifications** - Send order confirmations
8. **Add Analytics** - Track user behavior and sales

## Support

For issues or questions:
1. Check the main README.md
2. Review backend service logs
3. Check browser console for errors
4. Verify all services are running
