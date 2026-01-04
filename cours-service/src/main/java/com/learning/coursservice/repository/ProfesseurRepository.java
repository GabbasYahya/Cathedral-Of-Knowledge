package com.learning.coursservice.repository;

import com.learning.coursservice.entity.Professeur;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.rest.core.annotation.RepositoryRestResource;

import java.util.List;

import org.springframework.data.repository.query.Param;
// ...existing code...
@RepositoryRestResource(path = "professeurs")
public interface ProfesseurRepository extends JpaRepository<Professeur, Long> {

    List<Professeur> findBySpecialite(@Param("specialite") String specialite);

    Professeur findByEmail(@Param("email") String email);

    java.util.Optional<Professeur> findByUserId(Long userId);
}