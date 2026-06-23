package com.turfbook.controller;

import com.turfbook.dto.TurfDto;
import com.turfbook.dto.TurfRequest;
import com.turfbook.service.TurfService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/turfs")
public class TurfController {

    @Autowired private TurfService turfService;

    @GetMapping
    public List<TurfDto> getTurfs(
        @RequestParam(required = false) String sport,
        @RequestParam(required = false) String location
    ) {
        return turfService.getAllTurfs(sport, location);
    }

    @GetMapping("/owner")
    public List<TurfDto> getOwnerTurfs(Authentication auth) {
        Long ownerId = Long.parseLong(auth.getName());
        return turfService.getTurfsByOwnerId(ownerId);
    }

    @GetMapping("/{id}")
    public TurfDto getTurf(@PathVariable Long id) {
        return turfService.getTurfById(id);
    }

    @PostMapping
    public TurfDto createTurf(Authentication auth, @RequestBody TurfRequest req) {
        Long ownerId = Long.parseLong(auth.getName());
        return turfService.createTurf(ownerId, req);
    }

    @PutMapping("/{id}")
    public TurfDto updateTurf(Authentication auth, @PathVariable Long id, @RequestBody TurfRequest req) {
        Long userId = Long.parseLong(auth.getName());
        String role = auth.getAuthorities().stream().findFirst().map(GrantedAuthority::getAuthority).orElse("");
        return turfService.updateTurf(id, userId, role, req);
    }

    @DeleteMapping("/{id}")
    public Map<String, String> deleteTurf(Authentication auth, @PathVariable Long id) {
        Long userId = Long.parseLong(auth.getName());
        String role = auth.getAuthorities().stream().findFirst().map(GrantedAuthority::getAuthority).orElse("");
        turfService.deleteTurf(id, userId, role);
        return Map.of("message", "Turf deactivated successfully");
    }
}
