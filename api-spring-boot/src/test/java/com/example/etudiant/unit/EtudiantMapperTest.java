package com.example.etudiant.unit;

import com.example.etudiant.dto.EtudiantDTO;
import com.example.etudiant.mapper.EtudiantMapper;
import com.example.etudiant.model.Etudiant;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.time.LocalDate;

import static org.assertj.core.api.Assertions.*;

@DisplayName("Tests unitaires - EtudiantMapper")
class EtudiantMapperTest {

    private EtudiantMapper mapper;

    @BeforeEach
    void setUp() {
        mapper = new EtudiantMapper();
    }

    @Test
    @DisplayName("toDTO() - doit convertir une entité en DTO avec l'âge calculé")
    void shouldMapEntityToDTOWithAge() {
        Etudiant etudiant = Etudiant.builder()
                .id(1L)
                .nom("Martin")
                .prenom("Bob")
                .cin("87654321")
                .email("bob@test.com")
                .dateNaissance(LocalDate.now().minusYears(20))
                .anneeInscription(2022)
                .departement("Maths")
                .build();

        EtudiantDTO dto = mapper.toDTO(etudiant);

        assertThat(dto).isNotNull();
        assertThat(dto.getNom()).isEqualTo("Martin");
        assertThat(dto.getAge()).isEqualTo(20);
        assertThat(dto.getCin()).isEqualTo("87654321");
    }

    @Test
    @DisplayName("toDTO() - doit gérer une date de naissance nulle")
    void shouldHandleNullDateNaissance() {
        Etudiant etudiant = Etudiant.builder()
                .id(2L)
                .nom("Test")
                .prenom("User")
                .cin("00000000")
                .email("test@test.com")
                .anneeInscription(2024)
                .build();

        EtudiantDTO dto = mapper.toDTO(etudiant);

        assertThat(dto.getAge()).isNull();
    }

    @Test
    @DisplayName("toDTO() - doit retourner null si entité null")
    void shouldReturnNullForNullEntity() {
        assertThat(mapper.toDTO(null)).isNull();
    }

    @Test
    @DisplayName("toEntity() - doit convertir un DTO en entité")
    void shouldMapDTOToEntity() {
        EtudiantDTO dto = EtudiantDTO.builder()
                .id(1L)
                .nom("Dupont")
                .prenom("Claire")
                .cin("11223344")
                .email("claire@test.com")
                .anneeInscription(2023)
                .build();

        Etudiant entity = mapper.toEntity(dto);

        assertThat(entity).isNotNull();
        assertThat(entity.getNom()).isEqualTo("Dupont");
        assertThat(entity.getCin()).isEqualTo("11223344");
    }

    @Test
    @DisplayName("toEntity() - doit retourner null si DTO null")
    void shouldReturnNullForNullDTO() {
        assertThat(mapper.toEntity(null)).isNull();
    }
}
