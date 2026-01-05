FROM mysql:8.0

ENV MYSQL_ROOT_PASSWORD=password
ENV MYSQL_DATABASE=simpleapp

COPY schema.sql /docker-entrypoint-initdb.d/

EXPOSE 3306
