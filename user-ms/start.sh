#!/bin/bash
echo "Stopping all containers..."
docker-compose down -v --remove-orphans || true
docker kill $(docker ps -q) 2>/dev/null || true
docker rm $(docker ps -aq) 2>/dev/null || true

echo "Starting stack (fresh)..."
docker-compose up -d --build

echo "Waiting for services to be healthy..."
timeout=120
elapsed=0
while ! docker exec user-ms-mysql-1 mysqladmin ping -h localhost -u root -proot --silent >/dev/null 2>&1; do
    echo "Waiting for MySQL... ($elapsed/$timeout)"
    sleep 5
    elapsed=$((elapsed+5))
    if [ $elapsed -ge $timeout ]; then
        echo "Timeout starting MySQL."
        exit 1
    fi
done
echo "MySQL is UP."

echo "Waiting for User Service..."
timeout=120
elapsed=0
while ! curl -s http://localhost:5454/actuator/health | grep -q 'UP'; do
    echo "Waiting for User Service... ($elapsed/$timeout)"
    sleep 5
    elapsed=$((elapsed+5))
    if [ $elapsed -ge $timeout ]; then
        echo "Timeout starting User Service."
        exit 1
    fi
done
echo "User Service is UP."

echo "Registering test user..."
curl -X POST http://localhost:5454/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Test User",
    "emailId": "test@test.com",
    "password": "password",
    "role": "ROLE_EMPLOYEE",
    "skills": ["java"]
  }'
echo ""
echo "Done."
