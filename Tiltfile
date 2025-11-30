# Build the Docker image
docker_build(
  'nodejs-tilt-app',
  '.',
  dockerfile='Dockerfile',
  live_update=[
    sync('.', '/app'),
    run('npm install', trigger=['package.json', 'package-lock.json'])
  ]
)

# Apply Kubernetes manifests
k8s_yaml(['k8s/deployment.yaml', 'k8s/service.yaml'])

# Configure the Kubernetes resource
k8s_resource(
  'nodejs-app',
  port_forwards='8081:3000',
  labels=['nodejs']
)
