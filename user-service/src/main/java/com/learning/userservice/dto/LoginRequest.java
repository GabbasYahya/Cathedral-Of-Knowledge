package com.learning.userservice.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class LoginRequest {

    @NotBlank(message = "Username requis")
    private String username;

    @NotBlank(message = "Password requis")
    private String password;
}