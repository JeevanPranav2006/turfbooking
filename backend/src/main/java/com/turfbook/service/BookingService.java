package com.turfbook.service;

import com.turfbook.dto.BookingDto;
import com.turfbook.dto.BookingRequest;
import com.turfbook.model.Booking;
import com.turfbook.model.Turf;
import com.turfbook.model.User;
import com.turfbook.repository.BookingRepository;
import com.turfbook.repository.TurfRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class BookingService {

    @Autowired private BookingRepository bookingRepository;
    @Autowired private TurfRepository turfRepository;

    /** Generate 1-hour slots from 06:00 to 22:00 and mark each as available/booked */
    public List<Map<String, Object>> getAvailableSlots(Long turfId, String date) {
        List<Booking> booked = bookingRepository.findByTurfIdAndDate(turfId, date);

        List<Map<String, Object>> slots = new ArrayList<>();
        DateTimeFormatter fmt = DateTimeFormatter.ofPattern("HH:mm");

        for (int hour = 6; hour < 22; hour++) {
            String start = String.format("%02d:00", hour);
            String end   = String.format("%02d:00", hour + 1);

            LocalTime slotStart = LocalTime.parse(start, fmt);
            LocalTime slotEnd   = LocalTime.parse(end, fmt);

            boolean isBooked = booked.stream().anyMatch(b -> {
                LocalTime bStart = LocalTime.parse(b.getStartTime(), fmt);
                LocalTime bEnd   = LocalTime.parse(b.getEndTime(), fmt);
                return slotStart.isBefore(bEnd) && slotEnd.isAfter(bStart);
            });

            Map<String, Object> slot = new LinkedHashMap<>();
            slot.put("start", start);
            slot.put("end", end);
            slot.put("available", !isBooked);
            slots.add(slot);
        }
        return slots;
    }

    public BookingDto createBooking(BookingRequest req, User currentUser) {
        Turf turf = turfRepository.findById(req.getTurfId())
            .filter(Turf::isActive)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Turf not found"));

        boolean conflict = bookingRepository.existsConflict(
            req.getTurfId(), req.getDate(), req.getStartTime(), req.getEndTime()
        );
        if (conflict) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "This slot is already booked");
        }

        double hours = calculateHours(req.getStartTime(), req.getEndTime());
        double totalPrice = hours * turf.getPricePerHour();

        Booking booking = new Booking();
        booking.setUser(currentUser);
        booking.setTurf(turf);
        booking.setDate(req.getDate());
        booking.setStartTime(req.getStartTime());
        booking.setEndTime(req.getEndTime());
        booking.setTotalPrice(totalPrice);
        booking.setStatus("confirmed");

        bookingRepository.save(booking);
        return BookingDto.from(booking);
    }

    public List<BookingDto> getMyBookings(Long userId) {
        return bookingRepository.findByUserIdOrderByCreatedAtDesc(userId)
            .stream().map(BookingDto::from).collect(Collectors.toList());
    }

    public List<BookingDto> getAllBookings() {
        return bookingRepository.findAllByOrderByCreatedAtDesc()
            .stream().map(BookingDto::from).collect(Collectors.toList());
    }

    public List<BookingDto> getOwnerBookings(Long ownerId) {
        return bookingRepository.findByTurfOwnerIdOrderByCreatedAtDesc(ownerId)
            .stream().map(BookingDto::from).collect(Collectors.toList());
    }

    public void cancelBooking(Long bookingId, User currentUser) {
        Booking booking = bookingRepository.findById(bookingId)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Booking not found"));

        boolean isOwner = booking.getUser().getId().equals(currentUser.getId());
        boolean isTurfOwner = booking.getTurf().getOwner() != null && booking.getTurf().getOwner().getId().equals(currentUser.getId());
        if (!isOwner && !isTurfOwner && !"ADMIN".equals(currentUser.getRole().name())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Not authorized");
        }
        if ("cancelled".equals(booking.getStatus())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Already cancelled");
        }

        booking.setStatus("cancelled");
        bookingRepository.save(booking);
    }

    private double calculateHours(String start, String end) {
        DateTimeFormatter fmt = DateTimeFormatter.ofPattern("HH:mm");
        LocalTime s = LocalTime.parse(start, fmt);
        LocalTime e = LocalTime.parse(end, fmt);
        return (e.toSecondOfDay() - s.toSecondOfDay()) / 3600.0;
    }
}
