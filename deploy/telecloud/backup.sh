#!/usr/bin/env bash
# Nightly backup of the database and CMS uploads. Keeps 14 days. Run from root's crontab.
set -euo pipefail
DEST=/var/backups/himilox
STAMP=$(date +%F-%H%M)
mkdir -p "$DEST"
sudo -u postgres pg_dump -Fc himilox > "$DEST/db-$STAMP.dump"
tar -czf "$DEST/uploads-$STAMP.tar.gz" -C /var/lib/himilox uploads
find "$DEST" -type f -mtime +14 -delete
