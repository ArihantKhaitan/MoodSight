# Firebase Studio

This is a NextJS starter in Firebase Studio.

To get started, take a look at src/app/page.tsx.

## Running the Project

### Prerequisites
- Node.js installed
- npm or yarn package manager

### Installation
1. Install dependencies:
   ```bash
   npm install
   ```

### Development
2. Run the development server (on port 3003):
   ```powershell
   npm run dev
   ```
   Wait for the message: `▲ Next.js 15.3.3` and `✓ Ready in X seconds`  
   Then open: `http://localhost:3003` or `http://127.0.0.1:3003`

### Production
3. Build the project:
   ```powershell
   npm run build
   ```
   Wait for the build to complete successfully.

4. Start the production server (on port 3003):
   ```powershell
   npm start
   ```
   Wait for: `▲ Next.js 15.3.3` and `✓ Ready on http://localhost:3003`  
   Then open: `http://localhost:3003` or `http://127.0.0.1:3003`

### Troubleshooting
- **"Connection Refused" error**: Make sure the server is actually running. You should see "Ready" in the terminal.
- **Port already in use**: Check if port 3003 is free: `netstat -ano | findstr :3003`
- **Build errors**: Run `npm run build` first to see any compilation errors.
- **Missing dependencies**: Run `npm install` if you see module errors.
- **Server not starting**: Try cleaning the build: `npm run clean` then `npm run dev`

### Other Commands
- `npm run genkit:dev` - Start Genkit development server
- `npm run genkit:watch` - Start Genkit with watch mode
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking
- `npm run clean` - Clean the .next build directory
