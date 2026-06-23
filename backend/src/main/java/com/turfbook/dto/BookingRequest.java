package com.turfbook.dto;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;

public class BookingRequest {
    @NotNull
    private Long turfId;

    @NotBlank
    private String date;       // YYYY-MM-DD

    @NotBlank
    private String startTime;  // HH:MM

    @NotBlank
    private String endTime;    // HH:MM

    // --- Getters ---
    public Long getTurfId() { return turfId; }
    public String getDate() { return date; }
    public String getStartTime() { return startTime; }
    public String getEndTime() { return endTime; }

    // --- Setters ---
    public void setTurfId(Long turfId) { this.turfId = turfId; }
    public void setDate(String date) { this.date = date; }
    public void setStartTime(String startTime) { this.startTime = startTime; }
    public void setEndTime(String endTime) { this.endTime = endTime; }
}
