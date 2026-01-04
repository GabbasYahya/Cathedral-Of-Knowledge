package com.learning.inscriptionservice.client;

import com.learning.inscriptionservice.model.Etudiant;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "user-service")
public interface UserRestClient {
    @GetMapping("/users/{id}")
    Etudiant getEtudiantById(@PathVariable("id") Long id);
}
