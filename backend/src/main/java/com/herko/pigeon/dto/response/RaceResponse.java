package com.herko.pigeon.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RaceResponse {
    private Long id;
    private String location;
    private Double distance;
    private LocalDateTime liberationDateTime;
    private LocalDateTime createdAt;
}
