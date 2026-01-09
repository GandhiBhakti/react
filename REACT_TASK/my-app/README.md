# 🚀 Product Manager - React Application

A modern, feature-rich React application demonstrating industry best practices with Redux state management, authentication, and CRUD operations.

## ✨ Features

- 🔐 **User Authentication** - Login/Register with JWT token management
- 📦 **Product Management** - Full CRUD operations with Redux
- 🎨 **Modern UI** - Responsive design with CSS variables
- 🔍 **Search & Pagination** - Advanced product filtering
- 📱 **Mobile Responsive** - Optimized for all devices
- 🌙 **Theme Support** - Light/Dark mode toggle
- 🛡️ **Type Safety** - JSDoc type definitions
- 🎯 **Clean Architecture** - Scalable project structure

## 🏗️ Project Structure

```
src/
├── assets/                 # Static assets
│   ├── images/            # Image files
│   └── styles/            # Global styles
│       └── variables.css  # CSS custom properties
├── components/            # Reusable UI components
│   └── ProtectedRoute.jsx # Authentication wrapper
├── constants/             # Application constants
│   └── index.js         # API endpoints, messages, etc.
├── context/              # React contexts
│   └── ThemeContext.jsx # Theme management
├── hooks/               # Custom React hooks
│   ├── useAuth.js      # Authentication utilities
│   └── useLocalStorage.js # LocalStorage management
├── hoc/                # Higher-Order Components
│   └── withAuth.js     # Authentication HOC
├── layouts/             # Layout components
│   ├── MainLayout.jsx  # Main app layout
│   └── MainLayout.css # Layout styles
├── pages/               # Page components
│   ├── Login.jsx       # Login page
│   ├── Register.jsx    # Registration page
│   ├── ProductList.jsx # Product list with table
│   ├── ProductForm.jsx # Add/Edit product form
│   ├── Auth.css       # Authentication styles
│   ├── ProductList.css # Product list styles
│   └── ProductForm.css # Product form styles
├── services/            # API services
│   ├── authService.js  # Authentication API
│   └── productService.js # Product API
├── store/              # Redux store configuration
│   ├── store.js        # Store setup
│   └── slices/        # Redux slices
│       ├── authSlice.js # Authentication state
│       └── productSlice.js # Product state
├── types/              # Type definitions
│   └── index.js       # JSDoc type definitions
├── utils/              # Utility functions
│   └── helpers.js     # Helper functions
├── App.js              # Main application component
└── App.css            # Global styles
```

## 🛠️ Technology Stack

- **React 18** - Modern React with hooks
- **Redux Toolkit** - State management with RTK Query
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **CSS3** - Modern CSS with variables and flexbox
- **ESLint** - Code linting and formatting

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd my-app
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📋 Available Scripts

- `npm start` - Run development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

## 🔐 Authentication

The application uses JWT-based authentication with the following features:

- **Login** - Authenticate with username/password
- **Registration** - Create new user accounts
- **Token Storage** - Secure JWT token storage in localStorage
- **Auto-logout** - Automatic logout on token expiration
- **Protected Routes** - Route protection for authenticated pages

### Test Credentials

You can use the DummyJSON API test credentials:

- Username: `kminchelle`
- Password: `0lelplR`

## 📦 Product Management

Full CRUD operations for product management:

- **Create** - Add new products with form validation
- **Read** - View products in a paginated table
- **Update** - Edit existing product details
- **Delete** - Remove products with confirmation
- **Search** - Real-time product search
- **Pagination** - Navigate through large datasets

## 🎨 UI/UX Features

- **Responsive Design** - Mobile-first approach
- **Loading States** - Visual feedback during API calls
- **Error Handling** - User-friendly error messages
- **Form Validation** - Client-side validation with feedback
- **Hover Effects** - Interactive UI elements
- **Smooth Transitions** - CSS animations and transitions

## 🏛️ Architecture Patterns

### Redux Toolkit

- Modern Redux with Redux Toolkit
- Async thunks for API calls
- Normalized state structure
- Time-travel debugging support

### Custom Hooks

- `useAuth` - Authentication utilities
- `useLocalStorage` - LocalStorage management
- Reusable logic across components

### Higher-Order Components

- `withAuth` - Authentication wrapper
- Component composition patterns

### Context API

- `ThemeContext` - Theme management
- Global state for UI preferences

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
REACT_APP_API_URL=https://dummyjson.com
REACT_APP_ENVIRONMENT=development
```

### API Configuration

All API endpoints are configured in `src/constants/index.js`:

```javascript
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: "/auth/login",
    REGISTER: "/users/add",
  },
  PRODUCTS: {
    LIST: "/products",
    DETAIL: (id) => `/products/${id}`,
    // ... more endpoints
  },
};
```

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🧪 Testing

The application is structured to support testing:

- Unit tests with Jest
- Component testing with React Testing Library
- Integration tests for API calls
- E2E testing support with Cypress

## 📈 Performance

- Code splitting with React.lazy
- Optimized bundle size
- Efficient Redux state management
- Memoized components where needed
- Optimized re-renders

## 🔒 Security

- JWT token validation
- Protected API routes
- Input sanitization
- XSS prevention
- CSRF protection considerations

## 📝 Code Quality

- ESLint configuration
- Prettier formatting
- JSDoc documentation
- Consistent naming conventions
- Type safety with JSDoc

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- [React](https://reactjs.org/) - UI library
- [Redux Toolkit](https://redux-toolkit.js.org/) - State management
- [DummyJSON](https://dummyjson.com/) - Fake API for testing
- [React Router](https://reactrouter.com/) - Routing library

---

**Built with ❤️ using modern React best practices**
