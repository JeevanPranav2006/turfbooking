package com.turfbook.controller;

import com.turfbook.dto.BookingDto;
import com.turfbook.dto.BookingRequest;
import com.turfbook.model.User;
import com.turfbook.repository.UserRepository;
import com.turfbook.service.BookingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import javax.validation.Valid;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {

    @Autowired private BookingService bookingService;
    @Autowired private UserRepository userRepository;

    @GetMapping("/slots/{turfId}")
    public List<Map<String, Object>> getSlots(
        @PathVariable Long turfId,
        @RequestParam String date
    ) {
        return bookingService.getAvailableSlots(turfId, date);
    }

    @PostMapping
    public BookingDto createBooking(@Valid @RequestBody BookingRequest req, Authentication auth) {
        User user = getCurrentUser(auth);
        return bookingService.createBooking(req, user);
    }

    @GetMapping("/my")
    public List<BookingDto> myBookings(Authentication auth) {
        Long userId = Long.parseLong(auth.getName());
        return bookingService.getMyBookings(userId);
    }

    @GetMapping("/all")
    public List<BookingDto> allBookings() {
        return bookingService.getAllBookings();
    }

    @GetMapping("/owner")
    public List<BookingDto> ownerBookings(Authentication auth) {
        Long ownerId = Long.parseLong(auth.getName());
        return bookingService.getOwnerBookings(ownerId);
    }

    @DeleteMapping("/{id}")
    public Map<String, String> cancelBooking(@PathVariable Long id, Authentication auth) {
        User user = getCurrentUser(auth);
        bookingService.cancelBooking(id, user);
        return Map.of("message", "Booking cancelled successfully");
    }

    private User getCurrentUser(Authentication auth) {
        Long userId = Long.parseLong(auth.getName());
        return userRepository.findById(userId)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "User not found"));
    }
}
