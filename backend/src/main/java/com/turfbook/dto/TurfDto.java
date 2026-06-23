package com.turfbook.dto;

import com.turfbook.model.Turf;

public class TurfDto {
    private Long id;
    private String name;
    private String location;
    private String sport;
    private Double pricePerHour;
    private String description;
    private String imageUrl;
    private String amenities;
    private Double rating;
    private boolean isActive;

    public static TurfDto from(Turf turf) {
        TurfDto dto = new TurfDto();
        dto.setId(turf.getId());
        dto.setName(turf.getName());
        dto.setLocation(turf.getLocation());
        dto.setSport(turf.getSport());
        dto.setPricePerHour(turf.getPricePerHour());
        dto.setDescription(turf.getDescription());
        dto.setImageUrl(turf.getImageUrl());
        dto.setAmenities(turf.getAmenities());
        dto.setRating(turf.getRating());
        dto.setActive(turf.isActive());
        return dto;
    }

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
}
