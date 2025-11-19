#!/bin/sh
set -e

echo "[API] Esperando a MySQL en $DB_HOST:$DB_PORT ..."

# Esperar hasta que el puerto esté abierto
while ! nc -z "$DB_HOST" "$DB_PORT"; do
  echo "[API] MySQL no disponible, reintentando..."
  sleep 2
done

echo "[API] MySQL está listo. Iniciando servidor..."
exec "$@"
