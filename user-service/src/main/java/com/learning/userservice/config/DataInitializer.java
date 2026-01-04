package com.learning.userservice.config;

import com.learning.userservice.entity.Role;
import com.learning.userservice.entity.User;
import com.learning.userservice.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.Arrays;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        if (userRepository.count() == 0) {
            User student1 = new User(
                    null,
                    "novice_kael",
                    "kael@cathedral.knowledge",
                    passwordEncoder.encode("password123"),
                    Role.STUDENT,
                    "Kael",
                    "Varn",
                    LocalDateTime.now(),
                    true
            );

            User student2 = new User(
                    null,
                    "adept_lyra",
                    "lyra@cathedral.knowledge",
                    passwordEncoder.encode("password123"),
                    Role.STUDENT,
                    "Lyra",
                    "Silvertongue",
                    LocalDateTime.now(),
                    true
            );

            // Professors
            User prof1 = new User(
                    null,
                    "prof_alaric",
                    "alaric.thorne@cathedral.edu",
                    passwordEncoder.encode("password123"),
                    Role.PROFESSOR,
                    "Alaric",
                    "Thorne",
                    LocalDateTime.now(),
                    true
            );

            User prof2 = new User(
                    null,
                    "prof_seraphina",
                    "seraphina.blackwood@cathedral.edu",
                    passwordEncoder.encode("password123"),
                    Role.PROFESSOR,
                    "Seraphina",
                    "Blackwood",
                    LocalDateTime.now(),
                    true
            );

            User prof3 = new User(
                    null,
                    "prof_silas",
                    "silas.vane@cathedral.edu",
                    passwordEncoder.encode("password123"),
                    Role.PROFESSOR,
                    "Silas",
                    "Vane",
                    LocalDateTime.now(),
                    true
            );

            User prof4 = new User(
                    null,
                    "prof_elara",
                    "elara.vance@cathedral.edu",
                    passwordEncoder.encode("password123"),
                    Role.PROFESSOR,
                    "Elara",
                    "Vance",
                    LocalDateTime.now(),
                    true
            );

            User prof5 = new User(
                    null,
                    "prof_orion",
                    "orion.pendergast@cathedral.edu",
                    passwordEncoder.encode("password123"),
                    Role.PROFESSOR,
                    "Orion",
                    "Pendergast",
                    LocalDateTime.now(),
                    true
            );

            // --- RESTORED ORIGINAL USERS ---
            User magisterAlaric = new User(
                    null,
                    "magister_alaric",
                    "alaric@cathedral.knowledge",
                    passwordEncoder.encode("password123"),
                    Role.PROFESSOR,
                    "Alaric",
                    "Blackwood",
                    LocalDateTime.now(),
                    true
            );

            userRepository.saveAll(Arrays.asList(student1, student2, prof1, prof2, prof3, prof4, prof5, magisterAlaric));
            System.out.println("Users initialized: 2 Students, 5 New Professors, 1 Restored Magister.");
        }
    }
}
