# EduLearn Platform

Full-stack e-learning course marketplace built for AWS EC2 deployment.

## Tech Stack

- Frontend: React, Vite, Tailwind CSS
- Backend: Node.js, Express.js
- Database: MongoDB Atlas
- Authentication: JWT with bcrypt-compatible password hashing
- Deployment: AWS EC2, PM2, Docker, Nginx

## Project Structure

```text
edulearn-platform/
├── client/
├── server/
├── nginx/
├── docker-compose.yml
└── README.md
```

## Backend Environment

Create `server/.env` from `server/.env.example`.

```bash
cd server
cp .env.example .env
```

Required variables:

```bash
PORT=5000
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/edulearn-platform
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=7d
CLIENT_ORIGIN=http://localhost:5173
ADMIN_INVITE_CODE=replace-with-admin-code
```

Admin accounts are created from the signup page by entering the `ADMIN_INVITE_CODE`.

## Local Development

Backend:

```bash
cd server
npm install
npm run dev
```

Frontend:

```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173`.

If the API terminal says `querySrv EBADNAME mongodb._tcp.<cluster>.mongodb.net`,
your `server/.env` still has the sample MongoDB URI. Replace it with the
connection string from MongoDB Atlas, then restart `npm run dev`.

## API Routes

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/courses`
- `GET /api/courses/:id`
- `POST /api/courses`
- `PUT /api/courses/:id`
- `DELETE /api/courses/:id`
- `POST /api/courses/:id/buy`
- `GET /api/users/dashboard`

## Method 1: Simple EC2 Deployment with Node.js and PM2

1. Launch an Ubuntu EC2 instance and open inbound ports `22`, `80`, and optionally `5000`.
2. SSH into the instance:

```bash
ssh -i your-key.pem ubuntu@your-ec2-public-ip
```

3. Install Node.js, npm, git, and PM2:

```bash
sudo apt update
sudo apt install -y nodejs npm git
sudo npm install -g pm2
```

4. Clone or upload the project:

```bash
git clone <your-repo-url>
cd edulearn-platform
```

5. Configure backend environment:

```bash
cd server
cp .env.example .env
nano .env
```

6. Install and start the backend:

```bash
npm install
pm2 start src/server.js --name edulearn-api
pm2 save
pm2 startup
```

7. Build the frontend:

```bash
cd ../client
npm install
VITE_API_URL=http://your-ec2-public-ip:5000/api npm run build
```

8. Serve the frontend with Nginx:

```bash
sudo apt install -y nginx
sudo rm -rf /var/www/html/*
sudo cp -r dist/* /var/www/html/
sudo systemctl restart nginx
```

This method is simple and easy to debug, but the backend and frontend build tools live directly on the server.

## Method 2: Optimized EC2 Deployment with Docker, Nginx, and Production Builds

This method uses lightweight production images, serves the Vite build through Nginx, and reverse proxies `/api` to Express.

1. Install Docker and Docker Compose:

```bash
sudo apt update
sudo apt install -y docker.io docker-compose-plugin git
sudo usermod -aG docker $USER
newgrp docker
```

2. Clone or upload the project:

```bash
git clone <your-repo-url>
cd edulearn-platform
```

3. Configure backend environment:

```bash
cp server/.env.example server/.env
nano server/.env
```

For Docker, set:

```bash
CLIENT_ORIGIN=http://your-ec2-public-ip
```

4. Build and run:

```bash
docker compose up -d --build
```

5. View logs:

```bash
docker compose logs -f
```

This method reduces runtime memory by serving static frontend files from Nginx and running only the API as Node.js.

## Production Build Commands

Frontend:

```bash
cd client
npm run build
```

Backend:

```bash
cd server
npm start
```

Docker:

```bash
docker compose up -d --build
```

## PM2 Commands

```bash
cd server
pm2 start src/server.js --name edulearn-api
pm2 status
pm2 logs edulearn-api
pm2 restart edulearn-api
pm2 save
pm2 startup
```

## Memory Monitoring Commands

```bash
free -h
top
ps aux --sort=-%mem | head
ps -o pid,cmd,%mem,%cpu,rss -C node
docker stats --no-stream
```

## Security Notes

- Passwords are hashed before storage.
- JWT secrets are read from environment variables.
- Private API routes require a valid bearer token.
- Admin API routes require `role: admin`.
- CORS is restricted with `CLIENT_ORIGIN`.
- Do not commit `.env` files.
