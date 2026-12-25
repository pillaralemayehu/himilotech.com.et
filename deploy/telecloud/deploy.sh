#!/usr/bin/env bash
# Build and (re)start the site. Run as the himilox user from /srv/himilox/app:  ./deploy/telecloud/deploy.sh
set -euo pipefail
cd /srv/himilox/app

# Pull the latest code when the folder is a git checkout
if [ -d .git ]; then git pull --ff-only; fi

# Load .env into this shell so the npm scripts (and Prisma) see DATABASE_URL / DIRECT_URL
set -a; source .env; set +a

# Keep CMS uploads outside the app folder so redeploys never delete them
mkdir -p /var/lib/himilox/uploads
if [ ! -L public/uploads ]; then rm -rf public/uploads; ln -s /var/lib/himilox/uploads public/uploads; fi

npm ci
npm run db:deploy        # apply any new database migrations
npm run build

sudo systemctl restart himilox
sleep 3
curl -fsS -o /dev/null -w "Site answered HTTP %{http_code}\n" http://127.0.0.1:3000/
