package com.turfbook.repository;

import com.turfbook.model.Turf;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TurfRepository extends JpaRepository<Turf, Long> {
    List<Turf> findByIsActiveTrue();
    List<Turf> findBySportAndIsActiveTrue(String sport);
    List<Turf> findByLocationContainingIgnoreCaseAndIsActiveTrue(String location);
    List<Turf> findBySportAndLocationContainingIgnoreCaseAndIsActiveTrue(String sport, String location);
    List<Turf> findByOwnerId(Long ownerId);
}
