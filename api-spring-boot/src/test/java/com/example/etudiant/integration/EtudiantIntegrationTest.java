package com.example.etudiant.integration;

import com.example.etudiant.dto.EtudiantDTO;
import com.example.etudiant.model.Etudiant;
import com.example.etudiant.repository.EtudiantRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.springframework.test.web.servlet.MockMvc;
import org.testcontainers.containers.PostgreSQLContainer;
import org.testcontainers.junit.jupiter.Container;
import org.testcontainers.junit.jupiter.Testcontainers;

import java.time.LocalDate;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@AutoConfigureMockMvc
@Testcontainers
@DisplayName("Tests d'intégration - EtudiantService avec Testcontainers")
class EtudiantIntegrationTest {

    @Container
    static PostgreSQLContainer<?> postgres =
            new PostgreSQLContainer<>("postgres:15")
                    .withDatabaseName("testdb")
                    .withUsername("test")
                    .withPassword("test");

    @DynamicPropertySource
    static void configureProperties(DynamicPropertyRegistry registry) {
        registry.add("spring.datasource.url", postgres::getJdbcUrl);
        registry.add("spring.datasource.username", postgres::getUsername);
        registry.add("spring.datasource.password", postgres::getPassword);
        registry.add("spring.cache.type", () -> "simple");
        registry.add("eureka.client.enabled", () -> "false");
    }

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private EtudiantRepository repository;

    @Autowired
    private ObjectMapper objectMapper;

    @BeforeEach
    void setUp() {
        repository.deleteAll();
    }

    @Test
    @DisplayName("POST /api/etudiants - doit persister et retourner un étudiant")
    void shouldPersistAndReturnEtudiant() throws Exception {
        EtudiantDTO dto = EtudiantDTO.builder()
                .nom("Dupont")
                .prenom("Alice")
                .cin("12345678")
                .email("alice@test.com")
                .anneeInscription(2023)
                .departement("Informatique")
                .dateNaissance(LocalDate.of(2000, 5, 10))
                .build();

        mockMvc.perform(post("/api/etudiants")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(dto)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.nom").value("Dupont"))
                .andExpect(jsonPath("$.cin").value("12345678"));

        assertThat(repository.findAll()).hasSize(1);
    }

    @Test
    @DisplayName("GET /api/etudiants - doit retourner la liste complète")
    void shouldReturnAllEtudiants() throws Exception {
        Etudiant e1 = Etudiant.builder()
                .nom("Martin").prenom("Bob").cin("11111111")
                .email("bob@test.com").anneeInscription(2022).build();
        Etudiant e2 = Etudiant.builder()
                .nom("Durand").prenom("Claire").cin("22222222")
                .email("claire@test.com").anneeInscription(2023).build();
        repository.saveAll(java.util.List.of(e1, e2));

        mockMvc.perform(get("/api/etudiants"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(2));
    }

    @Test
    @DisplayName("GET /api/etudiants/{id} - doit retourner un étudiant par ID")
    void shouldReturnEtudiantById() throws Exception {
        Etudiant saved = repository.save(Etudiant.builder()
                .nom("Test").prenom("User").cin("33333333")
                .email("user@test.com").anneeInscription(2024).build());

        mockMvc.perform(get("/api/etudiants/" + saved.getId()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.cin").value("33333333"));
    }

    @Test
    @DisplayName("PUT /api/etudiants/{id} - doit mettre à jour un étudiant")
    void shouldUpdateEtudiant() throws Exception {
        Etudiant saved = repository.save(Etudiant.builder()
                .nom("Ancien").prenom("Nom").cin("44444444")
                .email("ancien@test.com").anneeInscription(2021).build());

        EtudiantDTO update = EtudiantDTO.builder()
                .nom("Nouveau").prenom("Nom").cin("44444444")
                .email("nouveau@test.com").anneeInscription(2022).build();

        mockMvc.perform(put("/api/etudiants/" + saved.getId())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(update)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.nom").value("Nouveau"));
    }

    @Test
    @DisplayName("DELETE /api/etudiants/{id} - doit supprimer un étudiant")
    void shouldDeleteEtudiant() throws Exception {
        Etudiant saved = repository.save(Etudiant.builder()
                .nom("ToDelete").prenom("User").cin("55555555")
                .email("delete@test.com").anneeInscription(2020).build());

        mockMvc.perform(delete("/api/etudiants/" + saved.getId()))
                .andExpect(status().isNoContent());

        assertThat(repository.findById(saved.getId())).isEmpty();
    }

    @Test
    @DisplayName("GET /api/etudiants/annee/{annee} - doit filtrer par année d'inscription")
    void shouldFilterByAnneeInscription() throws Exception {
        repository.save(Etudiant.builder().nom("A").prenom("A").cin("66666661")
                .email("a1@test.com").anneeInscription(2022).build());
        repository.save(Etudiant.builder().nom("B").prenom("B").cin("66666662")
                .email("a2@test.com").anneeInscription(2023).build());
        repository.save(Etudiant.builder().nom("C").prenom("C").cin("66666663")
                .email("a3@test.com").anneeInscription(2022).build());

        mockMvc.perform(get("/api/etudiants/annee/2022"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(2));
    }

    @Test
    @DisplayName("POST /api/etudiants - doit rejeter un CIN dupliqué")
    void shouldRejectDuplicateCin() throws Exception {
        repository.save(Etudiant.builder().nom("X").prenom("X").cin("77777777")
                .email("x@test.com").anneeInscription(2023).build());

        EtudiantDTO dup = EtudiantDTO.builder().nom("Y").prenom("Y").cin("77777777")
                .email("y@test.com").anneeInscription(2023).build();

        mockMvc.perform(post("/api/etudiants")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(dup)))
                .andExpect(status().is5xxServerError());
    }
}
