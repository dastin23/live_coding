FROM node:20-alpine

WORKDIR /app

# Copy package.json dulu supaya cache layer npm install lebih efisien
COPY package*.json ./
RUN npm install

# Copy sisa source code
COPY . .

EXPOSE 5173

# --host 0.0.0.0 WAJIB supaya Vite bisa diakses dari luar container
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]