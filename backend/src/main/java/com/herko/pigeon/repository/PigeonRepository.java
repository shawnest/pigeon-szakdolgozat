package com.herko.pigeon.repository;

import com.herko.pigeon.entity.Pigeon;
import com.herko.pigeon.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PigeonRepository extends JpaRepository<Pigeon, Long> {
    boolean existsByRingNumber(String ringNumber);
    List<Pigeon> findByUser(User user);
}
