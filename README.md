# Checkout Frontend

React-based e-commerce checkout interface.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev
# Open http://localhost:5173

# Build for production
npm run build
```

## 🐳 Docker

```bash
# Build image
docker build -t checkout-frontend:v1 .

# Run container
docker run -p 8080:8080 checkout-frontend:v1
# Open http://localhost:8080
```

## ☸️ Kubernetes Deployment

```bash
# Deploy with Helm
helm install checkout-frontend ./helm \
  --namespace ecommerce \
  --create-namespace

# Port forward to test
kubectl port-forward svc/checkout-frontend 8080:80 -n ecommerce
```

## 📁 Project Structure

```
checkout-frontend/
├── src/
│   ├── components/
│   │   ├── Cart.jsx
│   │   ├── PaymentForm.jsx
│   │   └── CheckoutFlow.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
├── helm/
├── Dockerfile
├── nginx.conf
└── package.json
```

## 🔧 Configuration

Environment variables (set in `.env.local`):
- `VITE_BACKEND_URL` - Backend API URL (default: auto-detected)

## 🛠️ Tech Stack

- React 18
- Vite 5
- Axios
- Nginx (production)

## 📦 Features

- Shopping cart display
- Payment form with validation
- Order confirmation
- Responsive design
- Nginx reverse proxy for API calls
# checkout-frontend
