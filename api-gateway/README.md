# API Gateway

## Overview
API Gateway serves as the single entry point for all client requests to the microservices. It handles routing, load balancing, and service discovery integration.

## Port
8080

## Features
- Dynamic routing based on service discovery
- Load balancing across service instances
- Centralized entry point
- Request filtering and transformation
- Distributed tracing support

## Running the Gateway

### Using Maven
```bash
mvn clean install
mvn spring-boot:run
```

### Using Java
```bash
mvn clean package
java -jar target/api-gateway-0.0.1-SNAPSHOT.jar
```

## API Routes

All requests are routed through `http://localhost:8080`:

### User Service
```
GET/POST/PUT/DELETE http://localhost:8080/api/users/**
```

### Job Service
```
GET/POST/PUT/DELETE http://localhost:8080/api/jobs/**
```

### Company Service
```
GET/POST/PUT/DELETE http://localhost:8080/api/companies/**
```

### Application Service
```
GET/POST/PUT/DELETE http://localhost:8080/api/applications/**
```

### Review Service
```
GET/POST/PUT/DELETE http://localhost:8080/api/reviews/**
```

### Profile Service
```
GET/POST/PUT/DELETE http://localhost:8080/api/profiles/**
```

### Resume Service
```
GET/POST/PUT/DELETE http://localhost:8080/api/resumes/**
```

## How It Works

1. Client sends request to API Gateway
2. Gateway discovers service location from Eureka
3. Gateway routes request to appropriate service instance
4. Response is returned to client

## Load Balancing

The gateway automatically load balances requests across multiple instances of the same service using Spring Cloud LoadBalancer.

## Service Discovery

The gateway uses Eureka for service discovery:
```yaml
spring.cloud.gateway.discovery.locator.enabled=true
```

## Configuration

Routes are configured in `application.yml`:
```yaml
spring:
  cloud:
    gateway:
      routes:
        - id: user-service
          uri: lb://user-service
          predicates:
            - Path=/api/users/**
```

The `lb://` prefix indicates load-balanced routing via Eureka.

## Health Check
```
http://localhost:8080/actuator/health
```

## Actuator Endpoints
```
http://localhost:8080/actuator
```

## Prerequisites
- Eureka Server must be running on port 8761
- Target microservices must be registered with Eureka
