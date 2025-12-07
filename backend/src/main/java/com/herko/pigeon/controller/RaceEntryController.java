package com.herko.pigeon.controller;

import com.herko.pigeon.dto.request.EnterRaceRequest;
import com.herko.pigeon.dto.response.RaceEntryResponse;
import com.herko.pigeon.entity.User;
import com.herko.pigeon.facade.RaceEntryFacade;
import com.herko.pigeon.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/api/races/entries")
@RequiredArgsConstructor
public class RaceEntryController {
    private final RaceEntryFacade raceEntryFacade;
    private final UserService userService;

    @PostMapping
    public ResponseEntity<RaceEntryResponse> enterRace(
            @Valid @RequestBody EnterRaceRequest request,
            @AuthenticationPrincipal String username) {
        User user = userService.getUserByUsername(username);
        RaceEntryResponse response = raceEntryFacade.enterRace(user, request);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @DeleteMapping("/{raceId}/{pigeonId}")
    public void withdrawFromRace(
            @PathVariable Long raceId,
            @PathVariable Long pigeonId,
            @AuthenticationPrincipal String username) {
        User user = userService.getUserByUsername(username);
        raceEntryFacade.withdrawFromRace(user, raceId, pigeonId);
    }

    @GetMapping("/race/{raceId}")
    public List<RaceEntryResponse> getRaceEntries(@PathVariable Long raceId) {
        return raceEntryFacade.getRaceEntries(raceId);
    }

    @GetMapping("/my-entries")
    public List<RaceEntryResponse> getMyEntries(@AuthenticationPrincipal String username) {
        User user = userService.getUserByUsername(username);

        return raceEntryFacade.getUserRaceEntries(user);
    }

    @GetMapping("/race/{raceId}/count")
    public long getRaceEntryCount(@PathVariable Long raceId) {
        return raceEntryFacade.getRaceEntryCount(raceId);
    }

    @PostMapping("/{raceId}/finalize")
    @PreAuthorize("hasRole('ADMIN')")
    public void finalizeRace(@PathVariable Long raceId) {
        raceEntryFacade.finalizeRace(raceId);
    }
}
