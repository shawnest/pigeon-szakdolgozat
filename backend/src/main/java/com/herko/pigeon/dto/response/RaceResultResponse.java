package com.herko.pigeon.dto.response;

import com.herko.pigeon.entity.Pigeon;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RaceResultResponse {
    private Long id;
    private Long raceId;
    private Long pigeonId;
    private String ringNumber;
    private String color;
    private Pigeon.Sex sex;
    private Integer ability;
    private String username;
    private Integer position;
    private Double score;
}
