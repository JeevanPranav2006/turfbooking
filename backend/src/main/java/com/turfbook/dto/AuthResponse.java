package com.turfbook.dto;

public class AuthResponse {
    private String accessToken;
    private String tokenType = "bearer";
    private UserDto user;

    public AuthResponse() {}

    public AuthResponse(String accessToken, String tokenType, UserDto user) {
        this.accessToken = accessToken;
        this.tokenType = tokenType;
        this.user = user;
    }

    // --- Getters ---
    public String getAccessToken() { return accessToken; }
    public String getTokenType() { return tokenType; }
    public UserDto getUser() { return user; }

    // --- Setters ---
    public void setAccessToken(String accessToken) { this.accessToken = accessToken; }
    public void setTokenType(String tokenType) { this.tokenType = tokenType; }
    public void setUser(UserDto user) { this.user = user; }
}
