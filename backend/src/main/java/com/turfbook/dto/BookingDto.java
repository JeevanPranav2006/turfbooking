package com.turfbook.dto;

import com.turfbook.model.Booking;

public class BookingDto {
    private Long id;
    private Long userId;
    private Long turfId;
    private String date;
    private String startTime;
    private String endTime;
    private Double totalPrice;
    private String status;
    private TurfDto turf;

    public static BookingDto from(Booking booking) {
        BookingDto dto = new BookingDto();
        dto.setId(booking.getId());
        dto.setUserId(booking.getUser().getId());
        dto.setTurfId(booking.getTurf().getId());
        dto.setDate(booking.getDate());
        dto.setStartTime(booking.getStartTime());
        dto.setEndTime(booking.getEndTime());
        dto.setTotalPrice(booking.getTotalPrice());
        dto.setStatus(booking.getStatus());
        dto.setTurf(TurfDto.from(booking.getTurf()));
        return dto;
    }

    // --- Getters ---
    public Long getId() { return id; }
    public Long getUserId() { return userId; }
    public Long getTurfId() { return turfId; }
    public String getDate() { return date; }
    public String getStartTime() { return startTime; }
    public String getEndTime() { return endTime; }
    public Double getTotalPrice() { return totalPrice; }
    public String getStatus() { return status; }
    public TurfDto getTurf() { return turf; }

    // --- Setters ---
    public void setId(Long id) { this.id = id; }
    public void setUserId(Long userId) { this.userId = userId; }
    public void setTurfId(Long turfId) { this.turfId = turfId; }
    public void setDate(String date) { this.date = date; }
    public void setStartTime(String startTime) { this.startTime = startTime; }
    public void setEndTime(String endTime) { this.endTime = endTime; }
    public void setTotalPrice(Double totalPrice) { this.totalPrice = totalPrice; }
    public void setStatus(String status) { this.status = status; }
    public void setTurf(TurfDto turf) { this.turf = turf; }
}
