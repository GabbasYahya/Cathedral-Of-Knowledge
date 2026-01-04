package com.learning.inscriptionservice.client;

import com.learning.inscriptionservice.model.Cours;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "cours-service")
public interface CoursRestClient {
    @GetMapping("/cours/{id}")
    Cours getCoursById(@PathVariable("id") Long id);
}
