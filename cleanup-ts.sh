#!/bin/bash

# Cleanup script to remove TypeScript files after conversion to JavaScript

echo "🧹 Cleaning up TypeScript files..."

# Remove TypeScript config files
rm -f tsconfig.json
rm -f vite.config.ts
rm -f vite.config.server.ts
rm -f tailwind.config.ts

# Remove TypeScript definition files
rm -f client/vite-env.d.ts

# Remove old TypeScript files (keep a backup first)
mkdir -p .ts-backup
mv client/App.tsx .ts-backup/ 2>/dev/null
mv client/lib/themeContext.tsx .ts-backup/ 2>/dev/null
mv client/lib/applicationState.ts .ts-backup/ 2>/dev/null
mv client/lib/employeeState.ts .ts-backup/ 2>/dev/null
mv client/lib/utils.ts .ts-backup/ 2>/dev/null
mv client/components/ThemeToggle.tsx .ts-backup/ 2>/dev/null
mv client/pages/Index.tsx .ts-backup/ 2>/dev/null
mv client/components/ui/button.tsx .ts-backup/ 2>/dev/null
mv client/components/ui/card.tsx .ts-backup/ 2>/dev/null
mv server/index.ts .ts-backup/ 2>/dev/null
mv server/node-build.ts .ts-backup/ 2>/dev/null
mv server/routes/demo.ts .ts-backup/ 2>/dev/null
mv shared/api.ts .ts-backup/ 2>/dev/null

echo "✅ TypeScript files moved to .ts-backup/"
echo "🎉 Project converted to JavaScript!"
echo ""
echo "📋 Next steps:"
echo "1. Run 'npm install' to ensure dependencies are up to date"
echo "2. Run 'npm run dev' to start the development server"
echo "3. Test your application to make sure everything works"
echo ""
echo "💡 Note: You may need to convert remaining .tsx files to .jsx manually"
echo "    Use the same pattern: remove type annotations and change file extensions"
