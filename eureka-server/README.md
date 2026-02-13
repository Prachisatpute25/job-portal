# Eureka Server - Service Discovery

## Overview
Eureka Server provides service discovery for the microservices architecture. All microservices register with Eureka, allowing them to discover and communicate with each other.

## Port
8761

## Features
- Service registration and discovery
- Health monitoring
- Load balancing support
- Web dashboard for monitoring

## Running the Server

### Using Maven
```bash
mvn clean install
mvn spring-boot:run
```

### Using Java
```bash
mvn clean package
java -jar target/eureka-server-0.0.1-SNAPSHOT.jar
```

## Accessing the Dashboard
Open your browser and navigate to:
```
http://localhost:8761
```

## Configuration

The server is configured to:
- Not register itself as a client
- Not fetch registry from other Eureka servers
- Run in standalone mode

## Client Configuration

Services register with Eureka using:
```properties
eureka.client.service-url.defaultZone=http://localhost:8761/eureka/
eureka.client.register-with-eureka=true
eureka.client.fetch-registry=true
```

## Registered Services

Once running, you should see these services registered:
- user-service
- job-service
- company-service
- application-service
- api-gateway
- review-service
- profile-service
- resume-service

## Health Check
```
http://localhost:8761/actuator/health
```
