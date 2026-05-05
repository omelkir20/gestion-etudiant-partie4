package com.example.etudiant.repository;

import com.example.etudiant.model.Etudiant;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface EtudiantRepository extends JpaRepository<Etudiant, Long> {

    List<Etudiant> findByAnneeInscription(Integer anneeInscription);

    List<Etudiant> findByDepartement(String departement);

    Optional<Etudiant> findByCin(String cin);

    Optional<Etudiant> findByEmail(String email);

    boolean existsByCin(String cin);

    boolean existsByEmail(String email);
}
