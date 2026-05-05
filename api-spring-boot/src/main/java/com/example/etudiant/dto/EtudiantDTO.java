package com.example.etudiant.dto;

import lombok.*;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class EtudiantDTO {
    private Long id;
    private String nom;
    private String prenom;
    private String cin;
    private String email;
    private String telephone;
    private LocalDate dateNaissance;
    private Integer anneeInscription;
    private String departement;
    private String filiere;
    private Integer age;
}
