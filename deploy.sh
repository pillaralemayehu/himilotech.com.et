#!/bin/bash
# Runs on the Plesk server after each Git deployment (Post deployment actions).
# Usage in Plesk:  bash deploy.sh
set -e
cd "$(dirname "$0")"
mkdir -p tmp
exec > >(tee -a tmp/deploy.log) 2>&1
echo "=== deploy $(date) ==="

# Make sure the Plesk Node.js binary is on PATH (the newest one found wins)
for d in /opt/plesk/node/*/bin /usr/local/bin; do
  [ -x "$d/node" ] && export PATH="$d:$PATH"
done
echo "node $(node -v), npm $(npm -v)"

if [ ! -f .env ]; then echo "ERROR: .env is missing in $(pwd)"; exit 1; fi

npm install --include=dev --no-audit --no-fund   # build tools are devDependencies
npm run db:deploy                                 # applies new database migrations only
npm run build

touch tmp/restart.txt                             # tells Passenger to restart the app
echo "=== deploy finished ==="
