package com.herko.pigeon.dto.request;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import javax.validation.constraints.NotNull;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class EnterRaceRequest {
    @NotNull
    private Long raceId;

    @NotNull
    private Long pigeonId;
}
