#!/bin/bash
set -e

# Update package list
apt-get update

# Install system dependencies
apt-get install -y build-essential curl

# Create project directory structure
mkdir -p /workspace/src/components /workspace/src/services /workspace/src/types /workspace/src/utils /workspace/src/i18n /workspace/tests/unit/components /workspace/tests/unit/services /workspace/tests/unit/utils

# Initialize npm project
cd /workspace
npm init -y

# Install React/Vite dependencies
npm install react react-dom vite @vitejs/plugin-react typescript @types/react @types/react-dom --save

# Install testing dependencies  
npm install --save-dev @testing-library/react @testing-library/jest-dom jest @types/jest jsdom --save-dev

# Create basic configuration files
echo "import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173
  }
})" > vite.config.ts

echo "{ 
  \"compilerOptions\": {
    \"target\": \"ES2020\",
    \"useDefineForClassFields\": true,
    \"lib\": [\"ES2020\", \"DOM\", \"DOM.Iterable\"],
    \"module\": \"ESNext\",
    \"skipLibCheck\": true,

    /* Bundler mode */
    \"moduleResolution\": \"bundler\",
    \"allowImportingTsExtensions\": true,
    \"resolveJsonModule\": true,
    \"isolatedModules\": true,
    \"noEmit\": true,
    \"jsx\": \"react-jsx\",

    /* Linting */
    \"strict\": true,
    \"noUnusedLocals\": true,
    \"noUnusedParameters\": true,
    \"noFallthroughCasesInSwitch\": true
  },
  \"include\": [\"src\"]
}" > tsconfig.json

# Create basic files
echo "import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)" > src/main.tsx

echo "import React from 'react'
import './App.css'

function App() {
  return (
    <div className=\"app\">
      <h1>Structorizer - NSS Diagram Editor</h1>
      <p>React/Vite version of Structorizer</p>
    </div>
  )
}

export default App" > src/App.tsx

echo "<!DOCTYPE html>
<html>
<head>
    <title>Structorizer</title>
</head>
<body>
    <div id='root'></div>
</body>
</html>" > index.html

echo "Environment setup complete"
