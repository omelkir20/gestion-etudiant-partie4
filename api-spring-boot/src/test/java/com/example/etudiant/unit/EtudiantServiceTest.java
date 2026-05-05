package com.example.etudiant.unit;

import com.example.etudiant.dto.EtudiantDTO;
import com.example.etudiant.mapper.EtudiantMapper;
import com.example.etudiant.model.Etudiant;
import com.example.etudiant.repository.EtudiantRepository;
import com.example.etudiant.service.EtudiantService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
@DisplayName("Tests unitaires - EtudiantService")
class EtudiantServiceTest {

    @Mock
    private EtudiantRepository repository;

    @Mock
    private EtudiantMapper mapper;

    @InjectMocks
    private EtudiantService service;

    private Etudiant etudiant;
    private EtudiantDTO etudiantDTO;

    @BeforeEach
    void setUp() {
        etudiant = Etudiant.builder()
                .id(1L)
                .nom("Dupont")
                .prenom("Alice")
                .cin("12345678")
                .email("alice@test.com")
                .anneeInscription(2023)
                .departement("Informatique")
                .dateNaissance(LocalDate.of(2000, 1, 15))
                .build();

        etudiantDTO = EtudiantDTO.builder()
                .id(1L)
                .nom("Dupont")
                .prenom("Alice")
                .cin("12345678")
                .email("alice@test.com")
                .anneeInscription(2023)
                .departement("Informatique")
                .age(24)
                .build();
    }

    @Test
    @DisplayName("findAll() - doit retourner tous les étudiants")
    void shouldReturnAllEtudiants() {
        when(repository.findAll()).thenReturn(List.of(etudiant));
        when(mapper.toDTO(etudiant)).thenReturn(etudiantDTO);

        List<EtudiantDTO> result = service.findAll();

        assertThat(result).hasSize(1);
        assertThat(result.get(0).getNom()).isEqualTo("Dupont");
        verify(repository, times(1)).findAll();
    }

    @Test
    @DisplayName("findById() - doit retourner un étudiant existant")
    void shouldReturnEtudiantById() {
        when(repository.findById(1L)).thenReturn(Optional.of(etudiant));
        when(mapper.toDTO(etudiant)).thenReturn(etudiantDTO);

        EtudiantDTO result = service.findById(1L);

        assertThat(result).isNotNull();
        assertThat(result.getCin()).isEqualTo("12345678");
    }

    @Test
    @DisplayName("findById() - doit lancer une exception si étudiant introuvable")
    void shouldThrowExceptionWhenEtudiantNotFound() {
        when(repository.findById(99L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> service.findById(99L))
                .isInstanceOf(RuntimeException.class)
                .hasMessageContaining("99");
    }

    @Test
    @DisplayName("findByAnneeInscription() - doit filtrer par année")
    void shouldReturnEtudiantsByAnneeInscription() {
        when(repository.findByAnneeInscription(2023)).thenReturn(List.of(etudiant));
        when(mapper.toDTO(etudiant)).thenReturn(etudiantDTO);

        List<EtudiantDTO> result = service.findByAnneeInscription(2023);

        assertThat(result).hasSize(1);
        assertThat(result.get(0).getAnneeInscription()).isEqualTo(2023);
    }

    @Test
    @DisplayName("create() - doit créer un étudiant si CIN et email uniques")
    void shouldCreateEtudiant() {
        when(repository.existsByCin(etudiantDTO.getCin())).thenReturn(false);
        when(repository.existsByEmail(etudiantDTO.getEmail())).thenReturn(false);
        when(mapper.toEntity(etudiantDTO)).thenReturn(etudiant);
        when(repository.save(etudiant)).thenReturn(etudiant);
        when(mapper.toDTO(etudiant)).thenReturn(etudiantDTO);

        EtudiantDTO result = service.create(etudiantDTO);

        assertThat(result).isNotNull();
        assertThat(result.getCin()).isEqualTo("12345678");
        verify(repository).save(etudiant);
    }

    @Test
    @DisplayName("create() - doit rejeter un CIN dupliqué")
    void shouldRejectDuplicateCin() {
        when(repository.existsByCin(etudiantDTO.getCin())).thenReturn(true);

        assertThatThrownBy(() -> service.create(etudiantDTO))
                .isInstanceOf(RuntimeException.class)
                .hasMessageContaining("CIN");

        verify(repository, never()).save(any());
    }

    @Test
    @DisplayName("create() - doit rejeter un email dupliqué")
    void shouldRejectDuplicateEmail() {
        when(repository.existsByCin(etudiantDTO.getCin())).thenReturn(false);
        when(repository.existsByEmail(etudiantDTO.getEmail())).thenReturn(true);

        assertThatThrownBy(() -> service.create(etudiantDTO))
                .isInstanceOf(RuntimeException.class)
                .hasMessageContaining("email");

        verify(repository, never()).save(any());
    }

    @Test
    @DisplayName("delete() - doit supprimer un étudiant existant")
    void shouldDeleteEtudiant() {
        when(repository.existsById(1L)).thenReturn(true);

        service.delete(1L);

        verify(repository).deleteById(1L);
    }

    @Test
    @DisplayName("delete() - doit lancer une exception si étudiant introuvable")
    void shouldThrowExceptionOnDeleteNotFound() {
        when(repository.existsById(99L)).thenReturn(false);

        assertThatThrownBy(() -> service.delete(99L))
                .isInstanceOf(RuntimeException.class);

        verify(repository, never()).deleteById(any());
    }

    @Test
    @DisplayName("findAll() - doit retourner liste vide si aucun étudiant")
    void shouldReturnEmptyListWhenNoEtudiants() {
        when(repository.findAll()).thenReturn(List.of());

        List<EtudiantDTO> result = service.findAll();

        assertThat(result).isEmpty();
    }
}
