package com.learning.coursservice.repository;

import com.learning.coursservice.entity.Professeur;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.rest.core.annotation.RepositoryRestResource;

import java.util.List;

@RepositoryRestResource(path = "professeurs")
public interface ProfesseurRepository extends JpaRepository<Professeur, Long> {

    List<Professeur> findBySpecialite(String specialite);

    Professeur findByEmail(String email);
}