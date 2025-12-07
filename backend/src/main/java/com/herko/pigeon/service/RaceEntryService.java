package com.herko.pigeon.service;

import com.herko.pigeon.dto.response.RaceEntryResponse;
import com.herko.pigeon.entity.Pigeon;
import com.herko.pigeon.entity.Race;
import com.herko.pigeon.entity.RaceEntry;
import com.herko.pigeon.entity.User;
import com.herko.pigeon.mapper.RaceEntryMapper;
import com.herko.pigeon.repository.PigeonRepository;
import com.herko.pigeon.repository.RaceEntryRepository;
import com.herko.pigeon.repository.RaceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class RaceEntryService {

    private final RaceEntryRepository raceEntryRepository;
    private final RaceRepository raceRepository;
    private final PigeonRepository pigeonRepository;
    private final RaceEntryMapper raceEntryMapper;

    private static final Random RANDOM = new Random();

    @Transactional
    public RaceEntryResponse enterRace(User user, Long raceId, Long pigeonId) {
        Race race = raceRepository.findById(raceId)
                .orElseThrow(() -> new IllegalArgumentException("Race not found with id: " + raceId));

        Pigeon pigeon = pigeonRepository.findById(pigeonId)
                .orElseThrow(() -> new IllegalArgumentException("Pigeon not found with id: " + pigeonId));

        if (!pigeon.getUser().getId().equals(user.getId())) {
            throw new IllegalArgumentException("You can only enter your own pigeons");
        }

        if (LocalDateTime.now().isAfter(race.getLiberationDateTime())) {
            throw new IllegalArgumentException("Race has already started");
        }

        if (raceEntryRepository.findByRaceAndPigeon(race, pigeon).isPresent()) {
            throw new IllegalArgumentException("Pigeon is already entered in this race");
        }

        RaceEntry entry = RaceEntry.builder()
                .race(race)
                .pigeon(pigeon)
                .user(user)
                .build();

        RaceEntry savedEntry = raceEntryRepository.save(entry);
        return raceEntryMapper.toResponse(savedEntry);
    }

    @Transactional
    public void withdrawFromRace(User user, Long raceId, Long pigeonId) {
        Race race = raceRepository.findById(raceId)
                .orElseThrow(() -> new IllegalArgumentException("Race not found with id: " + raceId));

        Pigeon pigeon = pigeonRepository.findById(pigeonId)
                .orElseThrow(() -> new IllegalArgumentException("Pigeon not found with id: " + pigeonId));

        if (LocalDateTime.now().isAfter(race.getLiberationDateTime())) {
            throw new IllegalArgumentException("Cannot withdraw after race has started");
        }

        RaceEntry entry = raceEntryRepository.findByRaceAndPigeon(race, pigeon)
                .orElseThrow(() -> new IllegalArgumentException("Pigeon is not entered in this race"));

        if (!entry.getUser().getId().equals(user.getId())) {
            throw new IllegalArgumentException("You can only withdraw your own entries");
        }

        raceEntryRepository.delete(entry);
    }

    @Transactional(readOnly = true)
    public List<RaceEntryResponse> getRaceEntries(Long raceId) {
        Race race = raceRepository.findById(raceId)
                .orElseThrow(() -> new IllegalArgumentException("Race not found with id: " + raceId));

        List<RaceEntry> entries = raceEntryRepository.findByRace(race);
        return raceEntryMapper.toResponseList(entries);
    }

    @Transactional(readOnly = true)
    public List<RaceEntryResponse> getUserRaceEntries(User user) {
        List<RaceEntry> entries = raceEntryRepository.findByUser(user);
        return raceEntryMapper.toResponseList(entries);
    }

    public long getRaceEntryCount(Long raceId) {
        Race race = raceRepository.findById(raceId)
                .orElseThrow(() -> new IllegalArgumentException("Race not found with id: " + raceId));

        return raceEntryRepository.countByRace(race);
    }

    @Transactional
    public void finalizeRace(Long raceId) {
        Race race = raceRepository.findById(raceId)
                .orElseThrow(() -> new IllegalArgumentException("Race not found with id: " + raceId));

        if (LocalDateTime.now().isBefore(race.getLiberationDateTime())) {
            throw new IllegalArgumentException("Race has not started yet");
        }

        List<RaceEntry> entries = raceEntryRepository.findByRace(race);

        if (entries.isEmpty()) {
            throw new IllegalArgumentException("No pigeons entered in this race");
        }

        if (entries.stream().anyMatch(e -> e.getPosition() != null)) {
            throw new IllegalArgumentException("Race results already exist");
        }

        List<RaceEntry> sortedEntries = calculateAndSortResults(entries, race.getDistance());
        raceEntryRepository.saveAll(sortedEntries);
    }

    private List<RaceEntry> calculateAndSortResults(List<RaceEntry> entries, Double distance) {
        List<RaceEntryWithScore> entriesWithScores = entries.stream()
                .map(entry -> new RaceEntryWithScore(entry, calculateScore(entry, distance)))
                .sorted(Comparator.comparingDouble(RaceEntryWithScore::getScore).reversed())
                .collect(Collectors.toList());

        for (int i = 0; i < entriesWithScores.size(); i++) {
            RaceEntryWithScore ews = entriesWithScores.get(i);
            ews.entry.setPosition(i + 1);
            ews.entry.setScore(ews.score);
        }

        return entriesWithScores.stream()
                .map(ews -> ews.entry)
                .collect(Collectors.toList());
    }

    private double calculateScore(RaceEntry entry, Double distance) {
        int ability = entry.getPigeon().getAbility();
        double randomFactor = 0.8 + (RANDOM.nextDouble() * 0.4);
        return (ability * randomFactor) / distance;
    }


    private static class RaceEntryWithScore {
        RaceEntry entry;
        Double score;

        RaceEntryWithScore(RaceEntry entry, Double score) {
            this.entry = entry;
            this.score = score;
        }

        Double getScore() {
            return score;
        }
    }
}
