package com.herko.pigeon.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PigeonResponse {
    private Long id;
    private String ringNumber;
    private String color;
    private String sex;
    private Integer ability;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
