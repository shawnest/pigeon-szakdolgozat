package com.herko.pigeon.repository;

import com.herko.pigeon.entity.Race;
import com.herko.pigeon.entity.RaceEntry;
import com.herko.pigeon.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface RaceEntryRepository extends JpaRepository<RaceEntry, Long> {
    List<RaceEntry> findByRace(Race race);

    List<RaceEntry> findByUser(User user);

    Optional<RaceEntry> findByRaceAndPigeon(Race race, com.herko.pigeon.entity.Pigeon pigeon);

    long countByRace(Race race);
}
