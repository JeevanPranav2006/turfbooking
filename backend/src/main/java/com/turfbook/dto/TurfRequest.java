package com.turfbook.dto;

public class TurfRequest {
    private String name;
    private String location;
    private String sport;
    private Double pricePerHour;
    private String description;
    private String imageUrl;
    private String amenities;
    private Double rating;

    // --- Getters ---
    public String getName() { return name; }
    public String getLocation() { return location; }
    public String getSport() { return sport; }
    public Double getPricePerHour() { return pricePerHour; }
    public String getDescription() { return description; }
    public String getImageUrl() { return imageUrl; }
    public String getAmenities() { return amenities; }
    public Double getRating() { return rating; }

    // --- Setters ---
    public void setName(String name) { this.name = name; }
    public void setLocation(String location) { this.location = location; }
    public void setSport(String sport) { this.sport = sport; }
    public void setPricePerHour(Double pricePerHour) { this.pricePerHour = pricePerHour; }
    public void setDescription(String description) { this.description = description; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
    public void setAmenities(String amenities) { this.amenities = amenities; }
    public void setRating(Double rating) { this.rating = rating; }
}
