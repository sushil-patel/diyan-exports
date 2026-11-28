package com.diyan.exports.repositories;

import com.diyan.exports.model.Certification;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface CertificationRepository extends JpaRepository<Certification, Long> {
    Optional<Certification> findByCertId(String certId);
}
