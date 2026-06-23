package com.turfbook.service;

import com.turfbook.dto.TurfDto;
import com.turfbook.dto.TurfRequest;
import com.turfbook.model.Turf;
import com.turfbook.model.User;
import com.turfbook.repository.TurfRepository;
import com.turfbook.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class TurfService {

    @Autowired private TurfRepository turfRepository;
    @Autowired private UserRepository userRepository;

    public List<TurfDto> getAllTurfs(String sport, String location) {
        List<Turf> turfs;
        boolean hasSport = sport != null && !sport.isEmpty() && !sport.equals("all");
        boolean hasLocation = location != null && !location.isEmpty();

        if (hasSport && hasLocation) {
            turfs = turfRepository.findBySportAndLocationContainingIgnoreCaseAndIsActiveTrue(sport, location);
        } else if (hasSport) {
            turfs = turfRepository.findBySportAndIsActiveTrue(sport);
        } else if (hasLocation) {
            turfs = turfRepository.findByLocationContainingIgnoreCaseAndIsActiveTrue(location);
        } else {
            turfs = turfRepository.findByIsActiveTrue();
        }
        return turfs.stream().map(TurfDto::from).collect(Collectors.toList());
    }

    public List<TurfDto> getTurfsByOwnerId(Long ownerId) {
        List<Turf> turfs = turfRepository.findByOwnerId(ownerId);
        return turfs.stream().map(TurfDto::from).collect(Collectors.toList());
    }

    public TurfDto getTurfById(Long id) {
        Turf turf = turfRepository.findById(id)
            .filter(Turf::isActive)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Turf not found"));
        return TurfDto.from(turf);
    }

    public TurfDto createTurf(Long ownerId, TurfRequest req) {
        User owner = userRepository.findById(ownerId)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Owner not found"));
        Turf turf = new Turf();
        applyRequest(turf, req);
        turf.setOwner(owner);
        turfRepository.save(turf);
        return TurfDto.from(turf);
    }

    public TurfDto updateTurf(Long turfId, Long userId, String userRole, TurfRequest req) {
        Turf turf = turfRepository.findById(turfId)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Turf not found"));

        if (!"ROLE_ADMIN".equals(userRole) && (turf.getOwner() == null || !turf.getOwner().getId().equals(userId))) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Not authorized to update this turf");
        }

        applyRequest(turf, req);
        turfRepository.save(turf);
        return TurfDto.from(turf);
    }

    public void deleteTurf(Long turfId, Long userId, String userRole) {
        Turf turf = turfRepository.findById(turfId)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Turf not found"));

        if (!"ROLE_ADMIN".equals(userRole) && (turf.getOwner() == null || !turf.getOwner().getId().equals(userId))) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Not authorized to delete this turf");
        }

        turf.setActive(false);
        turfRepository.save(turf);
    }

    private void applyRequest(Turf turf, TurfRequest req) {
        turf.setName(req.getName());
        turf.setLocation(req.getLocation());
        turf.setSport(req.getSport());
        turf.setPricePerHour(req.getPricePerHour());
        turf.setDescription(req.getDescription());
        turf.setImageUrl(req.getImageUrl());
        turf.setAmenities(req.getAmenities());
        turf.setRating(req.getRating() != null ? req.getRating() : 4.0);
    }
}
