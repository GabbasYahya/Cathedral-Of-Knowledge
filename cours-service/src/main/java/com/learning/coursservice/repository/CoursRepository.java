package com.learning.coursservice.repository;

import com.learning.coursservice.entity.Cours;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.rest.core.annotation.RepositoryRestResource;
import org.springframework.data.rest.core.annotation.RestResource;

import java.util.List;

@RepositoryRestResource(path = "cours")
public interface CoursRepository extends JpaRepository<Cours, Long> {

    @RestResource(path = "by-professeur")
    List<Cours> findByProfesseurId(Long professeurId);

    @RestResource(path = "by-categorie")
    List<Cours> findByCategorie(String categorie);

    @RestResource(path = "by-niveau")
    List<Cours> findByNiveau(String niveau);

    @RestResource(path = "active")
    List<Cours> findByIsActiveTrue();
}