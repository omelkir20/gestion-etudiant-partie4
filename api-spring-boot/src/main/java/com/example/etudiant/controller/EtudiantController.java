package com.example.etudiant.controller;

import com.example.etudiant.dto.EtudiantDTO;
import com.example.etudiant.service.EtudiantService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/etudiants")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class EtudiantController {

    private final EtudiantService service;

    @GetMapping
    public ResponseEntity<List<EtudiantDTO>> getAll() {
        return ResponseEntity.ok(service.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<EtudiantDTO> getById(@PathVariable Long id) {
        return ResponseEntity.ok(service.findById(id));
    }

    @GetMapping("/annee/{annee}")
    public ResponseEntity<List<EtudiantDTO>> getByAnnee(@PathVariable Integer annee) {
        return ResponseEntity.ok(service.findByAnneeInscription(annee));
    }

    @GetMapping("/departement/{departement}")
    public ResponseEntity<List<EtudiantDTO>> getByDepartement(@PathVariable String departement) {
        return ResponseEntity.ok(service.findByDepartement(departement));
    }

    @PostMapping
    public ResponseEntity<EtudiantDTO> create(@RequestBody EtudiantDTO dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<EtudiantDTO> update(@PathVariable Long id, @RequestBody EtudiantDTO dto) {
        return ResponseEntity.ok(service.update(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
