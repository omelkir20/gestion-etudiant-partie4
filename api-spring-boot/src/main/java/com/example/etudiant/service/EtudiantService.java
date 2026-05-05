package com.example.etudiant.service;

import com.example.etudiant.dto.EtudiantDTO;
import com.example.etudiant.mapper.EtudiantMapper;
import com.example.etudiant.model.Etudiant;
import com.example.etudiant.repository.EtudiantRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class EtudiantService {

    private final EtudiantRepository repository;
    private final EtudiantMapper mapper;

    @Cacheable("etudiants")
    public List<EtudiantDTO> findAll() {
        return repository.findAll()
                .stream()
                .map(mapper::toDTO)
                .collect(Collectors.toList());
    }

    public EtudiantDTO findById(Long id) {
        return repository.findById(id)
                .map(mapper::toDTO)
                .orElseThrow(() -> new RuntimeException("Etudiant non trouvé avec l'id: " + id));
    }

    public List<EtudiantDTO> findByAnneeInscription(Integer annee) {
        return repository.findByAnneeInscription(annee)
                .stream()
                .map(mapper::toDTO)
                .collect(Collectors.toList());
    }

    public List<EtudiantDTO> findByDepartement(String departement) {
        return repository.findByDepartement(departement)
                .stream()
                .map(mapper::toDTO)
                .collect(Collectors.toList());
    }

    @CacheEvict(value = "etudiants", allEntries = true)
    public EtudiantDTO create(EtudiantDTO dto) {
        if (repository.existsByCin(dto.getCin())) {
            throw new RuntimeException("Un étudiant avec ce CIN existe déjà: " + dto.getCin());
        }
        if (repository.existsByEmail(dto.getEmail())) {
            throw new RuntimeException("Un étudiant avec cet email existe déjà: " + dto.getEmail());
        }
        Etudiant etudiant = mapper.toEntity(dto);
        Etudiant saved = repository.save(etudiant);
        return mapper.toDTO(saved);
    }

    @CacheEvict(value = "etudiants", allEntries = true)
    public EtudiantDTO update(Long id, EtudiantDTO dto) {
        Etudiant existing = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Etudiant non trouvé avec l'id: " + id));

        existing.setNom(dto.getNom());
        existing.setPrenom(dto.getPrenom());
        existing.setEmail(dto.getEmail());
        existing.setTelephone(dto.getTelephone());
        existing.setDateNaissance(dto.getDateNaissance());
        existing.setAnneeInscription(dto.getAnneeInscription());
        existing.setDepartement(dto.getDepartement());
        existing.setFiliere(dto.getFiliere());

        return mapper.toDTO(repository.save(existing));
    }

    @CacheEvict(value = "etudiants", allEntries = true)
    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new RuntimeException("Etudiant non trouvé avec l'id: " + id);
        }
        repository.deleteById(id);
    }
}
