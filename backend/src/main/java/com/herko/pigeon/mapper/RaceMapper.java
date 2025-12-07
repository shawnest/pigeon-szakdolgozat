package com.herko.pigeon.mapper;

import com.herko.pigeon.dto.response.RaceResponse;
import com.herko.pigeon.entity.Race;
import org.mapstruct.Mapper;

import java.util.List;

@Mapper(componentModel = "spring")
public interface RaceMapper {

    RaceResponse toResponse(Race race);

    List<RaceResponse> toResponseList(List<Race> races);
}
