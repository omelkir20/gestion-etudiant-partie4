package com.example.etudiant.mapper;

import com.example.etudiant.dto.EtudiantDTO;
import com.example.etudiant.model.Etudiant;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.time.Period;

@Component
public class EtudiantMapper {

    public EtudiantDTO toDTO(Etudiant etudiant) {
        if (etudiant == null) return null;

        Integer age = null;
        if (etudiant.getDateNaissance() != null) {
            age = Period.between(etudiant.getDateNaissance(), LocalDate.now()).getYears();
        }

        return EtudiantDTO.builder()
                .id(etudiant.getId())
                .nom(etudiant.getNom())
                .prenom(etudiant.getPrenom())
                .cin(etudiant.getCin())
                .email(etudiant.getEmail())
                .telephone(etudiant.getTelephone())
                .dateNaissance(etudiant.getDateNaissance())
                .anneeInscription(etudiant.getAnneeInscription())
                .departement(etudiant.getDepartement())
                .filiere(etudiant.getFiliere())
                .age(age)
                .build();
    }

    public Etudiant toEntity(EtudiantDTO dto) {
        if (dto == null) return null;

        return Etudiant.builder()
                .id(dto.getId())
                .nom(dto.getNom())
                .prenom(dto.getPrenom())
                .cin(dto.getCin())
                .email(dto.getEmail())
                .telephone(dto.getTelephone())
                .dateNaissance(dto.getDateNaissance())
                .anneeInscription(dto.getAnneeInscription())
                .departement(dto.getDepartement())
                .filiere(dto.getFiliere())
                .build();
    }
}
