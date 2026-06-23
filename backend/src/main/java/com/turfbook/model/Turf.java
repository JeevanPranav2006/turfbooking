package com.turfbook.model;

import org.hibernate.annotations.CreationTimestamp;

import javax.persistence.*;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "turfs")
public class Turf {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String location;

    @Column(nullable = false)
    private String sport;  // football, cricket, tennis, badminton

    @Column(nullable = false)
    private Double pricePerHour;

    @Column(columnDefinition = "TEXT")
    private String description;

    private String imageUrl;

    @Column(columnDefinition = "TEXT")
    private String amenities;  // JSON array string

    private Double rating = 4.0;

    private boolean isActive = true;

    @CreationTimestamp
    private LocalDateTime createdAt;

    @OneToMany(mappedBy = "turf", cascade = CascadeType.ALL)
    private List<Booking> bookings;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "owner_id")
    private User owner;

    // --- Getters ---
    public Long getId() { return id; }
    public String getName() { return name; }
    public String getLocation() { return location; }
    public String getSport() { return sport; }
    public Double getPricePerHour() { return pricePerHour; }
    public String getDescription() { return description; }
    public String getImageUrl() { return imageUrl; }
    public String getAmenities() { return amenities; }
    public Double getRating() { return rating; }
    public boolean isActive() { return isActive; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public List<Booking> getBookings() { return bookings; }
    public User getOwner() { return owner; }

    // --- Setters ---
    public void setId(Long id) { this.id = id; }
    public void setName(String name) { this.name = name; }
    public void setLocation(String location) { this.location = location; }
    public void setSport(String sport) { this.sport = sport; }
    public void setPricePerHour(Double pricePerHour) { this.pricePerHour = pricePerHour; }
    public void setDescription(String description) { this.description = description; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
    public void setAmenities(String amenities) { this.amenities = amenities; }
    public void setRating(Double rating) { this.rating = rating; }
    public void setActive(boolean active) { this.isActive = active; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public void setBookings(List<Booking> bookings) { this.bookings = bookings; }
    public void setOwner(User owner) { this.owner = owner; }
}
