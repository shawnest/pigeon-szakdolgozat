package com.herko.pigeon.facade;

import com.herko.pigeon.dto.request.EnterRaceRequest;
import com.herko.pigeon.dto.response.RaceEntryResponse;
import com.herko.pigeon.entity.User;
import com.herko.pigeon.service.RaceEntryService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Component
@RequiredArgsConstructor
public class RaceEntryFacade {
    private final RaceEntryService raceEntryService;

    @Transactional
    public RaceEntryResponse enterRace(User user, EnterRaceRequest request) {
        return raceEntryService.enterRace(user, request.getRaceId(), request.getPigeonId());
    }

    @Transactional
    public void withdrawFromRace(User user, Long raceId, Long pigeonId) {
        raceEntryService.withdrawFromRace(user, raceId, pigeonId);
    }

    public List<RaceEntryResponse> getRaceEntries(Long raceId) {
        return raceEntryService.getRaceEntries(raceId);
    }

    public List<RaceEntryResponse> getUserRaceEntries(User user) {
        return raceEntryService.getUserRaceEntries(user);
    }

    public long getRaceEntryCount(Long raceId) {
        return raceEntryService.getRaceEntryCount(raceId);
    }

    @Transactional
    public void finalizeRace(Long raceId) {
        raceEntryService.finalizeRace(raceId);
    }
}
