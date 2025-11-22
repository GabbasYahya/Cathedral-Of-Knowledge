package com.learning.coursservice.repository;

import com.learning.coursservice.entity.Module;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.rest.core.annotation.RepositoryRestResource;

import java.util.List;

@RepositoryRestResource(path = "modules")
public interface ModuleRepository extends JpaRepository<Module, Long> {

    List<Module> findByCoursIdOrderByOrdre(Long coursId);
}