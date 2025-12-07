package com.herko.pigeon.controller;

import com.herko.pigeon.dto.response.PigeonResponse;
import com.herko.pigeon.entity.Pigeon;
import com.herko.pigeon.entity.User;
import com.herko.pigeon.repository.PigeonRepository;
import com.herko.pigeon.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/pigeons")
@RequiredArgsConstructor
public class PigeonController {
    private final PigeonRepository pigeonRepository;
    private final UserService userService;

    @GetMapping("/my-pigeons")
    public List<PigeonResponse> getMyPigeons(@AuthenticationPrincipal String username) {
        User user = userService.getUserByUsername(username);
        List<Pigeon> pigeons = pigeonRepository.findByUser(user);

        return pigeons.stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    private PigeonResponse mapToResponse(Pigeon pigeon) {
        return PigeonResponse.builder()
                .id(pigeon.getId())
                .ringNumber(pigeon.getRingNumber())
                .color(pigeon.getColor())
                .sex(pigeon.getSex().name())
                .ability(pigeon.getAbility())
                .createdAt(pigeon.getCreatedAt())
                .updatedAt(pigeon.getUpdatedAt())
                .build();
    }
}
