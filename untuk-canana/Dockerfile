# Situs statis untuk Railway.
# Railway otomatis mendeteksi Dockerfile ini dan menyuntikkan variabel PORT.
FROM nginx:1.27-alpine

ENV PORT=8080

# template nginx: nginx:alpine otomatis mengganti ${PORT} saat container start
COPY default.conf.template /etc/nginx/templates/default.conf.template

# seluruh isi website
COPY . /usr/share/nginx/html

EXPOSE 8080
