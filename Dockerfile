# Situs statis untuk Railway (Dockerfile ini ada di ROOT repo).
# Railway otomatis memakai Dockerfile dan menyuntikkan variabel PORT.
FROM nginx:1.27-alpine

ENV PORT=8080

# template nginx: image nginx otomatis mengganti ${PORT} saat container start
COPY untuk-canana/default.conf.template /etc/nginx/templates/default.conf.template

# isi website
COPY untuk-canana/ /usr/share/nginx/html/

# buang file non-website supaya tidak bisa diunduh lewat browser
RUN cd /usr/share/nginx/html \
 && rm -f Dockerfile default.conf.template .dockerignore .gitignore DEPLOY.md README.md

EXPOSE 8080
