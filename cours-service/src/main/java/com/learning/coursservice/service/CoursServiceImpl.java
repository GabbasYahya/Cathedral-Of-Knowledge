package com.learning.coursservice.service;

import com.learning.coursservice.dto.CoursRequest;
import com.learning.coursservice.entity.Cours;
import com.learning.coursservice.entity.Professeur;
import com.learning.coursservice.repository.CoursRepository;
import com.learning.coursservice.repository.ProfesseurRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CoursServiceImpl implements CoursService {

    private final CoursRepository coursRepository;
    private final ProfesseurRepository professeurRepository;

    @Override
    @Transactional
    public Cours createCours(CoursRequest coursRequest) {
        // Find professor by User ID (from auth service)
        // If not found, create a new profile for this Magister
        Professeur professeur = professeurRepository.findByUserId(coursRequest.getProfesseurId())
                .orElseGet(() -> {
                    Professeur newProf = Professeur.builder()
                            .nom("Magister " + coursRequest.getProfesseurId()) // Placeholder name
                            .email("magister" + coursRequest.getProfesseurId() + "@cathedral.knowledge")
                            .specialite("Unknown Arts")
                            .bio("A mysterious scholar recently joined.")
                            .userId(coursRequest.getProfesseurId())
                            .build();
                    return professeurRepository.save(newProf);
                });

        Cours cours = Cours.builder()
                .titre(coursRequest.getTitre())
                .description(coursRequest.getDescription())
                .professeur(professeur)
                .dureeHeures(coursRequest.getDureeHeures())
                .niveau(coursRequest.getNiveau())
                .categorie(coursRequest.getCategorie())
                .placesDisponibles(coursRequest.getPlacesDisponibles())
                .isActive(true)
                .build();

        return coursRepository.save(cours);
    }

    @Override
    public List<Cours> getAllCours() {
        return coursRepository.findAll();
    }

    @Override
    public Cours getCoursById(Long id) {
        return coursRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Cours not found"));
    }
}
