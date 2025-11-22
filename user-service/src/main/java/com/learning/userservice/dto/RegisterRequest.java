package com.learning.userservice.dto;

import com.learning.userservice.entity.Role;
import jakarta.validation.constraints.*;
import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class RegisterRequest {

    @NotBlank(message = "Username requis")
    @Size(min = 3, max = 50)
    private String username;

    @NotBlank(message = "Email requis")
    @Email(message = "Email invalide")
    private String email;

    @NotBlank(message = "Password requis")
    @Size(min = 6, message = "Minimum 6 caractères")
    private String password;

    private String firstName;
    private String lastName;

    private Role role = Role.STUDENT;
}