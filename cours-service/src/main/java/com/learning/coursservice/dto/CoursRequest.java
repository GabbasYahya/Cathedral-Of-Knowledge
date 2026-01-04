package com.learning.coursservice.dto;

import lombok.Data;

@Data
public class CoursRequest {
    private String titre;
    private String description;
    private Long professeurId;
    private Integer dureeHeures;
    private String niveau;
    private String categorie;
    private Integer placesDisponibles;
}
