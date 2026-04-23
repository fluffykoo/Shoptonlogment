package org.example.shoptonlogement;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.netflix.eureka.server.EnableEurekaServer;

@SpringBootApplication
@EnableEurekaServer
public class ShoptonlogementApplication {

    public static void main(String[] args) {
        SpringApplication.run(ShoptonlogementApplication.class, args);
    }
}