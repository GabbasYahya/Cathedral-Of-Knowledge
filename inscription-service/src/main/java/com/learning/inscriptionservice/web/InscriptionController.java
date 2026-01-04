package com.learning.inscriptionservice.web;

import com.learning.inscriptionservice.client.CoursRestClient;
import com.learning.inscriptionservice.client.UserRestClient;
import com.learning.inscriptionservice.entity.Inscription;
import com.learning.inscriptionservice.model.Cours;
import com.learning.inscriptionservice.model.Etudiant;
import com.learning.inscriptionservice.repository.InscriptionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/inscriptions")
@RequiredArgsConstructor
public class InscriptionController {

    private final InscriptionRepository inscriptionRepository;
    private final CoursRestClient coursRestClient;
    private final UserRestClient userRestClient;

    @PostMapping
    public Inscription inscrire(@RequestBody Inscription inscription) {
        // Check if already enrolled
        List<Inscription> existing = inscriptionRepository.findByEtudiantId(inscription.getEtudiantId());
        boolean alreadyEnrolled = existing.stream()
                .anyMatch(i -> i.getCoursId().equals(inscription.getCoursId()));
        
        if (alreadyEnrolled) {
            throw new RuntimeException("You are already studying this text.");
        }

        // Verify existence
        Cours cours = coursRestClient.getCoursById(inscription.getCoursId());
        Etudiant etudiant = userRestClient.getEtudiantById(inscription.getEtudiantId());

        if (cours == null) {
            throw new RuntimeException("The sacred text (Course) could not be found.");
        }
        if (etudiant == null) {
            throw new RuntimeException("The scholar (Student) could not be found.");
        }

        inscription.setDateInscription(LocalDate.now());
        inscription.setStatus("EN_ATTENTE");
        return inscriptionRepository.save(inscription);
    }

    @GetMapping
    public List<Inscription> getAllInscriptions() {
        return inscriptionRepository.findAll();
    }

    @GetMapping("/etudiant/{id}")
    public List<Inscription> getInscriptionsByEtudiant(@PathVariable Long id) {
        return inscriptionRepository.findByEtudiantId(id);
    }
}
