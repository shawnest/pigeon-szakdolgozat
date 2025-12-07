package com.herko.pigeon.dto.request;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;
import javax.validation.constraints.Positive;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CreateRaceRequest {
    @NotBlank
    private String location;

    @NotNull
    @Positive
    private Double distance;

    @NotNull
    private LocalDateTime liberationDateTime;
}
