package com.learning.coursservice.controller;

import com.learning.coursservice.dto.CoursRequest;
import com.learning.coursservice.entity.Cours;
import com.learning.coursservice.service.CoursService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/cours")
@RequiredArgsConstructor
public class CoursController {

    private final CoursService coursService;

    @PostMapping
    public ResponseEntity<Cours> createCours(@RequestBody CoursRequest coursRequest) {
        return ResponseEntity.ok(coursService.createCours(coursRequest));
    }

    @GetMapping
    public ResponseEntity<List<Cours>> getAllCours() {
        return ResponseEntity.ok(coursService.getAllCours());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Cours> getCoursById(@PathVariable Long id) {
        return ResponseEntity.ok(coursService.getCoursById(id));
    }
}
