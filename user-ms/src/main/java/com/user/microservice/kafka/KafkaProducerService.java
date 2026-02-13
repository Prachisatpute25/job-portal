package com.user.microservice.kafka;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

@Service
public class KafkaProducerService {

    @Autowired
    private KafkaTemplate<String, String> kafkaTemplate;

    @org.springframework.beans.factory.annotation.Value("${app.kafka.enabled:true}")
    private boolean kafkaEnabled;

    public void sendMessage(String topic, String message) {
        if (!kafkaEnabled) {
            System.out.println("Kafka disabled, skipping message to topic: " + topic);
            return;
        }
        try {
            kafkaTemplate.send(topic, message);
        } catch (Exception e) {
            System.err.println("Failed to send Kafka message: " + e.getMessage());
        }
    }
}
