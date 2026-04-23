package com.example.shoptonlogement_logement_service;

import com.example.shoptonlogement_logement_service.entity.Logement;
import com.example.shoptonlogement_logement_service.repository.LogementRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

import java.math.BigDecimal;
import java.util.List;

@SpringBootApplication
public class ShoptonlogementLogementServiceApplication {

	public static void main(String[] args) {
		SpringApplication.run(ShoptonlogementLogementServiceApplication.class, args);
	}

	@Bean
	CommandLineRunner loadSampleData(LogementRepository logementRepository) {
		return args -> {
			if (logementRepository.count() > 0) {
				return;
			}

			logementRepository.saveAll(List.of(
					new Logement(null, "Appartement lumineux", "Appartement moderne proche des commerces.", "Appartement", "Paris 11e", new BigDecimal("1100"), 48, true, 1L),
					new Logement(null, "Studio renove", "Studio ideal pour etudiant ou jeune actif.", "Studio", "Lyon 3e", new BigDecimal("650"), 24, true, 2L),
					new Logement(null, "Maison avec terrasse", "Maison familiale avec grande terrasse.", "Maison", "Bordeaux", new BigDecimal("1450"), 90, true, 3L),
					new Logement(null, "Appartement 3 pieces", "Appartement spacieux et bien desservi.", "Appartement", "Marseille", new BigDecimal("950"), 65, true, 4L),
					new Logement(null, "Studio etudiant", "Petit studio fonctionnel proche du campus.", "Studio", "Toulouse", new BigDecimal("490"), 20, true, 5L)
			));
		};
	}
}
