package com.learning.coursservice.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.data.rest.core.config.RepositoryRestConfiguration;
import org.springframework.data.rest.webmvc.config.RepositoryRestConfigurer;
import org.springframework.web.servlet.config.annotation.CorsRegistry;

@Configuration
public class RestConfiguration implements RepositoryRestConfigurer {

    @Override
    public void configureRepositoryRestConfiguration(
            RepositoryRestConfiguration config,
            CorsRegistry cors) {

        // Exposer les IDs dans les réponses JSON
        config.exposeIdsFor(
                com.learning.coursservice.entity.Cours.class,
                com.learning.coursservice.entity.Professeur.class,
                com.learning.coursservice.entity.Module.class
        );

        // Base path déjà configuré dans application.yml : /api
    }
}