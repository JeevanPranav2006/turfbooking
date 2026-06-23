package com.turfbook.repository;

import com.turfbook.model.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, Long> {

    List<Booking> findByUserIdOrderByCreatedAtDesc(Long userId);

    List<Booking> findAllByOrderByCreatedAtDesc();

    List<Booking> findByTurfOwnerIdOrderByCreatedAtDesc(Long ownerId);

    @Query("SELECT b FROM Booking b WHERE b.turf.id = :turfId AND b.date = :date AND b.status = 'confirmed'")
    List<Booking> findByTurfIdAndDate(@Param("turfId") Long turfId, @Param("date") String date);

    @Query("SELECT COUNT(b) > 0 FROM Booking b WHERE b.turf.id = :turfId AND b.date = :date " +
           "AND b.status = 'confirmed' AND b.startTime < :endTime AND b.endTime > :startTime")
    boolean existsConflict(@Param("turfId") Long turfId,
                           @Param("date") String date,
                           @Param("startTime") String startTime,
                           @Param("endTime") String endTime);
}
