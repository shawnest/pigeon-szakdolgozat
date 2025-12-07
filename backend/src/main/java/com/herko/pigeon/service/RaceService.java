package com.herko.pigeon.service;

import com.herko.pigeon.dto.request.CreateRaceRequest;
import com.herko.pigeon.dto.response.RaceResponse;
import com.herko.pigeon.entity.Race;
import com.herko.pigeon.mapper.RaceMapper;
import com.herko.pigeon.repository.RaceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class RaceService {
    private final RaceRepository raceRepository;
    private final RaceMapper raceMapper;

    @Transactional
    public RaceResponse createRace(CreateRaceRequest request) {
        Race race = Race.builder()
                .location(request.getLocation())
                .distance(request.getDistance())
                .liberationDateTime(request.getLiberationDateTime())
                .build();

        Race savedRace = raceRepository.save(race);
        return raceMapper.toResponse(savedRace);
    }

    public RaceResponse getRaceById(Long id) {
        Race race = raceRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Race not found with id: " + id));
        return raceMapper.toResponse(race);
    }

    public List<RaceResponse> getUpcomingRaces() {
        List<Race> races = raceRepository.findByLiberationDateTimeAfter(LocalDateTime.now());
        return raceMapper.toResponseList(races);
    }

    public List<RaceResponse> getAllRacesResponse() {
        return raceMapper.toResponseList(raceRepository.findAll());
    }
}
