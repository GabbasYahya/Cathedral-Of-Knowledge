package com.learning.coursservice;

import com.learning.coursservice.entity.Professeur;
import com.learning.coursservice.repository.ProfesseurRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
@EnableDiscoveryClient
public class CoursServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(CoursServiceApplication.class, args);
    }

    @Bean
    CommandLineRunner init(ProfesseurRepository professeurRepository) {
        return args -> {
            if (professeurRepository.count() == 0) {
                Professeur prof = Professeur.builder()
                        .nom("Merlin the Wise")
                        .email("merlin@cathedral.com")
                        .specialite("Arcane Arts")
                        .bio("Grand Magister of the Cathedral.")
                        .build();
                professeurRepository.save(prof);
                System.out.println("Initialized default professor: Merlin");
            }
        };
    }
}