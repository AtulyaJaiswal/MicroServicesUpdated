# E-Commerce Frontend

Modern React frontend for the e-commerce microservices platform.

## Features

### Customer Features
- 🏠 **Home Page** - Hero section with featured products
- 🛍️ **Product Catalog** - Browse all products with search and category filters
- 📦 **Product Details** - Detailed product view with add to cart
- 🛒 **Shopping Cart** - Manage cart items with quantity controls
- 💳 **Checkout** - Complete order placement with shipping info
- 📊 **User Dashboard** - View order history and status

### Admin Features
- 📈 **Admin Dashboard** - Overview of products, orders, and revenue
- ➕ **Product Management** - Create, edit, and delete products
- 📦 **Inventory Management** - Update stock levels for products
- 📋 **Order Management** - View and monitor all customer orders

## Tech Stack

- **React 18** - UI library
- **Redux Toolkit** - State management
- **React Router v6** - Routing
- **TailwindCSS** - Styling
- **Vite** - Build tool
- **Axios** - HTTP client
- **Lucide React** - Icons

## Getting Started

### Prerequisites
- Node.js 16+ and npm
- Backend services running (API Gateway on port 3008)

### Installation

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## Project Structure

```
frontend/
├── src/
│   ├── components/        # Reusable components
│   │   ├── Layout/       # Navbar, Footer, ProtectedRoute
│   │   └── UI/           # LoadingSpinner, etc.
│   ├── pages/            # Page components
│   │   ├── Auth/         # Login, Register
│   │   ├── Home/         # Home page
│   │   ├── Products/     # Products, ProductDetail
│   │   ├── Cart/         # Shopping cart
│   │   ├── Checkout/     # Checkout flow
│   │   ├── Dashboard/    # User dashboard
│   │   └── Admin/        # Admin pages
│   ├── store/            # Redux store
│   │   ├── slices/       # Redux slices
│   │   └── index.js      # Store configuration
│   ├── services/         # API services
│   ├── lib/              # Utility functions
│   ├── App.jsx           # Main app component
│   ├── main.jsx          # Entry point
│   └── index.css         # Global styles
├── public/               # Static assets
├── index.html           # HTML template
├── vite.config.js       # Vite configuration
├── tailwind.config.js   # Tailwind configuration
└── package.json         # Dependencies
```

## API Configuration

The frontend connects to the backend API Gateway at `http://localhost:3008` via Vite proxy.

To change the API URL, update `vite.config.js`:

```javascript
server: {
  proxy: {
    '/api': {
      target: 'http://your-api-gateway:port',
      changeOrigin: true,
      rewrite: (path) => path.replace(/^\/api/, ''),
    },
  },
}
```

## Admin Access

To access admin features, log in with an account that has email: `admin@shop.com`

The admin check is currently email-based. For production, implement proper role-based access control.

## Environment Variables

Create a `.env` file if needed:

```env
VITE_API_URL=http://localhost:3008
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Features in Detail

### Authentication
- JWT-based authentication
- Token stored in localStorage
- Auto-redirect on auth state changes
- Protected routes for authenticated users

### State Management
- Redux Toolkit for global state
- Separate slices for auth, products, cart, orders
- Async thunks for API calls
- Optimistic updates where applicable

### Styling
- TailwindCSS utility classes
- Custom component classes
- Responsive design (mobile-first)
- Modern color scheme with primary blue theme

### User Experience
- Loading states with spinners
- Error handling with user-friendly messages
- Success notifications
- Smooth transitions and hover effects
- Accessible forms with validation

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Follow the existing code style
2. Use functional components with hooks
3. Keep components small and focused
4. Write meaningful commit messages

## License

MIT
