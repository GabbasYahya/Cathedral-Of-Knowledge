package com.learning.coursservice.service;

import com.learning.coursservice.dto.CoursRequest;
import com.learning.coursservice.entity.Cours;
import java.util.List;

public interface CoursService {
    Cours createCours(CoursRequest coursRequest);
    List<Cours> getAllCours();
    Cours getCoursById(Long id);
}
