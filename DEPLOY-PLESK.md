# Deploy on Plesk (MySQL)

1. Plesk > Websites & Domains > himilotech.com.et > Files > httpdocs.
   Upload this zip, extract it so package.json sits directly in httpdocs (overwrite old files).
   Delete the old `.next` folder.
2. Databases > your database > Connection info: note host, port, database name, user.
3. Create httpdocs/.env (copy .env.example) and fill in at least:
     DATABASE_URL="mysql://USER:PASSWORD@HOST:3306/DBNAME"
     AUTH_SECRET="<random string>"
     NEXT_PUBLIC_SITE_URL="https://himilotech.com.et"
     SEED_ADMIN_EMAIL, SEED_ADMIN_PASSWORD, SEED_ADMIN_NAME
4. Plesk > Node.js: Application root = httpdocs, startup file = server.js, mode = production.
   Click "NPM install". Then "Run script" one at a time, waiting for each to finish:
     db:deploy   (creates the tables)
     db:seed     (sample content + your admin account)
     build       (builds the site)
   Click "Restart App".
5. Open https://himilotech.com.et and https://himilotech.com.et/admin/login
6. After logging in: change the password, then delete SEED_ADMIN_PASSWORD from .env.

Create another admin later:  ADMIN_PASSWORD='Pass12345abc' npm run admin:create -- email "Name" ADMIN
