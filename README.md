# Node.js Tilt Development Environment

A local Kubernetes development setup using Tilt for hot-reload Node.js development.

## Prerequisites

- macOS
- [Homebrew](https://brew.sh/)
- Docker Desktop (or compatible container runtime)

## Installation

### 1. Install Kind (Kubernetes in Docker)

```bash
brew install kind
```

### 2. Install Tilt

```bash
brew install tilt
```

### 3. Install kubectl

```bash
brew install kubectl
```

### 4. Create a Kind Cluster

```bash
kind create cluster --name tilt-dev
```

Verify the cluster is running:

```bash
kubectl cluster-info --context kind-tilt-dev
```

### 5. Install Node.js Dependencies

```bash
npm install
```

## Usage

### Start Development Environment

From the project root, run:

```bash
tilt up
```

This will:
- Build the Docker image for the Node.js app
- Deploy to your Kind cluster
- Enable live code syncing (changes reflect without rebuilding)
- Forward port 8081 to access the app locally

### Access the Application

- **Node.js App:** http://localhost:8081
- **Tilt Dashboard:** http://localhost:10350

### Available Endpoints

| Endpoint | Description |
|----------|-------------|
| `GET /` | Returns JSON with greeting and app info |
| `GET /health` | Health check endpoint |

### Stop Development Environment

Press `Ctrl+C` in the terminal running Tilt, or run:

```bash
tilt down
```

### Delete Kind Cluster

When finished with development:

```bash
kind delete cluster --name tilt-dev
```

## Project Structure

```
├── Tiltfile              # Tilt configuration
├── Dockerfile            # Node.js app container
├── server.js             # Express.js application
├── package.json          # Node.js dependencies
└── k8s/
    ├── deployment.yaml   # Kubernetes Deployment
    └── service.yaml      # Kubernetes Service
```

## How It Works

1. **Tilt** watches for file changes in your project
2. When you edit `server.js` or other files, Tilt syncs them directly into the running container
3. **nodemon** restarts the Node.js process automatically
4. Changes appear instantly without rebuilding the Docker image

## Troubleshooting

### Cluster not found

Ensure Kind cluster is running:

```bash
kind get clusters
```

If no clusters exist, create one:

```bash
kind create cluster --name tilt-dev
```

### Port already in use

Check if another process is using port 8081:

```bash
lsof -i :8081
```

### View pod logs

```bash
kubectl logs -l app=nodejs-app -f
```
