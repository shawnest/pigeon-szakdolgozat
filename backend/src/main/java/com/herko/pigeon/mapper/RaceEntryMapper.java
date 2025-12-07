package com.herko.pigeon.mapper;

import com.herko.pigeon.dto.response.RaceEntryResponse;
import com.herko.pigeon.entity.RaceEntry;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.util.List;

@Mapper(componentModel = "spring")
public interface RaceEntryMapper {

    @Mapping(source = "race.id", target = "raceId")
    @Mapping(source = "pigeon.id", target = "pigeonId")
    @Mapping(source = "pigeon.ringNumber", target = "ringNumber")
    @Mapping(source = "pigeon.color", target = "color")
    @Mapping(source = "pigeon.sex", target = "sex")
    @Mapping(source = "user.username", target = "username")
    @Mapping(source = "createdAt", target = "enteredAt")
    RaceEntryResponse toResponse(RaceEntry entry);

    List<RaceEntryResponse> toResponseList(List<RaceEntry> entries);
}
