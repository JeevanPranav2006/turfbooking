package com.turfbook.model;

import org.hibernate.annotations.CreationTimestamp;

import javax.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "bookings")
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "turf_id", nullable = false)
    private Turf turf;

    @Column(nullable = false)
    private String date;       // YYYY-MM-DD

    @Column(nullable = false)
    private String startTime;  // HH:MM

    @Column(nullable = false)
    private String endTime;    // HH:MM

    @Column(nullable = false)
    private Double totalPrice;

    @Column(nullable = false)
    private String status = "confirmed";  // confirmed | cancelled

    @CreationTimestamp
    private LocalDateTime createdAt;

    // --- Getters ---
    public Long getId() { return id; }
    public User getUser() { return user; }
    public Turf getTurf() { return turf; }
    public String getDate() { return date; }
    public String getStartTime() { return startTime; }
    public String getEndTime() { return endTime; }
    public Double getTotalPrice() { return totalPrice; }
    public String getStatus() { return status; }
    public LocalDateTime getCreatedAt() { return createdAt; }

    // --- Setters ---
    public void setId(Long id) { this.id = id; }
    public void setUser(User user) { this.user = user; }
    public void setTurf(Turf turf) { this.turf = turf; }
    public void setDate(String date) { this.date = date; }
    public void setStartTime(String startTime) { this.startTime = startTime; }
    public void setEndTime(String endTime) { this.endTime = endTime; }
    public void setTotalPrice(Double totalPrice) { this.totalPrice = totalPrice; }
    public void setStatus(String status) { this.status = status; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
