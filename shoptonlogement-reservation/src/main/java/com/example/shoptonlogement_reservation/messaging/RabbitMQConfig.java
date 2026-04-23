package com.example.shoptonlogement_reservation.messaging;

import org.springframework.amqp.core.Queue;
import org.springframework.amqp.rabbit.connection.ConnectionFactory;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.amqp.support.converter.Jackson2JsonMessageConverter;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class RabbitMQConfig {

    public static final String QUEUE_RESERVATION_CREEE  = "queue.reservation.creee";
    public static final String QUEUE_RESERVATION_STATUT = "queue.reservation.statut";

    @Bean
    public Queue queueReservationCreee() {
        return new Queue(QUEUE_RESERVATION_CREEE, true);
    }

    @Bean
    public Queue queueReservationStatut() {
        return new Queue(QUEUE_RESERVATION_STATUT, true);
    }

    @Bean
    public Jackson2JsonMessageConverter messageConverter() {
        return new Jackson2JsonMessageConverter();
    }

    @Bean
    public RabbitTemplate rabbitTemplate(ConnectionFactory connectionFactory) {
        RabbitTemplate template = new RabbitTemplate(connectionFactory);
        template.setMessageConverter(messageConverter());
        return template;
    }
}
