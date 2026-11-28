package com.diyan.exports.repositories;

import com.diyan.exports.model.QualityPoint;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface QualityPointRepository extends JpaRepository<QualityPoint, Long> {
    List<QualityPoint> findByOrderByDisplayOrderAsc();
}
