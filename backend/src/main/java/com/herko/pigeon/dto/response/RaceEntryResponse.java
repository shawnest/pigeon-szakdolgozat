package com.herko.pigeon.dto.response;

import com.herko.pigeon.entity.Pigeon;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RaceEntryResponse {
    private Long id;
    private Long raceId;
    private Long pigeonId;
    private String ringNumber;
    private String color;
    private Pigeon.Sex sex;
    private String username;
    private LocalDateTime enteredAt;
    private Integer position;
    private Double score;
}
