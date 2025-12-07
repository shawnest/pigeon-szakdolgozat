package com.herko.pigeon.controller;

import com.herko.pigeon.dto.request.CreateRaceRequest;
import com.herko.pigeon.dto.response.RaceResponse;
import com.herko.pigeon.service.RaceService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/api/races")
@RequiredArgsConstructor
public class RaceController {
    private final RaceService raceService;

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<RaceResponse> createRace(@Valid @RequestBody CreateRaceRequest request) {
        RaceResponse response = raceService.createRace(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping("/{id}")
    public RaceResponse getRace(@PathVariable Long id) {
        return raceService.getRaceById(id);
    }

    @GetMapping("/upcoming")
    public List<RaceResponse> getUpcomingRaces() {
        return raceService.getUpcomingRaces();
    }

    @GetMapping
    public List<RaceResponse> getAllRaces() {
        return raceService.getAllRacesResponse();
    }
}
