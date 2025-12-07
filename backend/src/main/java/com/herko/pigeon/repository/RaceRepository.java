package com.herko.pigeon.repository;

import com.herko.pigeon.entity.Race;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface RaceRepository extends JpaRepository<Race, Long> {
    List<Race> findByLiberationDateTimeAfter(LocalDateTime dateTime);
}
