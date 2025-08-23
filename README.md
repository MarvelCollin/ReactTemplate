# React TypeScript Tailwind Template

A clean, minimal React template with TypeScript, Tailwind CSS, and modern development tools.

## Features

- ⚡ **Vite** - Fast build tool and development server
- ⚛️ **React 18** - Latest React with TypeScript support
- 🎨 **Tailwind CSS** - Utility-first CSS framework
- 🎯 **Lucide React** - Beautiful & consistent icons
- 📱 **Responsive Design** - Mobile-first approach
- 🔧 **TypeScript** - Type safety out of the box
- 📏 **ESLint** - Code linting and formatting
- 🐳 **Docker Support** - Containerized development environment

## Installation & Setup

### Option 1: Local Development

1. **Prerequisites:**
   - Node.js 18+ installed
   - npm or yarn package manager

2. **Install dependencies:**
```bash
npm install
```

3. **Start the development server:**
```bash
npm run dev
```

4. **Open your browser:**
   - Go to [http://localhost:3000](http://localhost:3000)

### Option 2: Docker Development

1. **Prerequisites:**
   - Docker Desktop installed and running
   - Docker Compose available

2. **Build the Docker container:**
```bash
docker-compose build
```

3. **Start the application:**
```bash
docker-compose up
```

4. **Open your browser:**
   - Go to [http://localhost:1001](http://localhost:1001)

5. **Stop the application:**
```bash
docker-compose down
```

## Available Scripts

### Local Development
- `npm run dev` - Start development server on port 3000
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Docker Development
- `docker-compose build` - Build the Docker container
- `docker-compose up` - Start the containerized application
- `docker-compose up -d` - Start in detached mode (background)
- `docker-compose down` - Stop and remove containers
- `docker-compose logs` - View application logs
- `docker ps` - See running containers (container name: `react-typescript-tailwind-template`)

## Project Structure

```
src/
├── components/        # React components
├── lib/              # Utility functions
├── hooks/            # Custom React hooks
├── types/            # TypeScript type definitions
└── utils/            # Helper utilities

Docker files:
├── Dockerfile        # Container configuration
└── docker-compose.yml # Multi-container setup
```

## Naming Convention

The project uses consistent naming across all components:

- **Package name**: `react-typescript-tailwind-template`
- **Container name**: `react-typescript-tailwind-template` 
- **Application title**: `React TypeScript Tailwind Template`
- **Docker image**: Built from directory name (auto-generated)

## Development Tips

### Local Development
- Hot reload is enabled by default
- TypeScript errors will show in the terminal
- ESLint will help maintain code quality

### Docker Development
- File changes will trigger hot reload inside the container
- Use `docker-compose logs -f` to see live logs
- Volume mounting ensures your code changes are reflected immediately
- Environment variable `CHOKIDAR_USEPOLLING=true` enables file watching on Windows
- Container name is explicitly set to `react-typescript-tailwind-template` for consistency

## Technologies Used

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **ESLint** - Code linting
- **Docker** - Containerization

## Troubleshooting

### Local Development
- If `npm run dev` fails, try deleting `node_modules` and running `npm install` again
- Make sure you're using Node.js 18 or higher

### Docker Development
- If Docker build fails, ensure Docker Desktop is running
- If port 1001 is in use, change it in `docker-compose.yml`
- Use `docker-compose down -v` to remove volumes if needed

## License

MIT License - feel free to use this template for your projects!
