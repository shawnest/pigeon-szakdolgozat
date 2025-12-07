package com.herko.pigeon.service;

import com.herko.pigeon.entity.Pigeon;
import com.herko.pigeon.entity.User;
import com.herko.pigeon.repository.PigeonRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Random;

@Service
@RequiredArgsConstructor
public class PigeonService {
    private final PigeonRepository pigeonRepository;

    private static final String[] COLORS = {
            "Blue Bar",           
            "Blue Check",         
            "Red Bar",            
            "Red Check",          
            "Black",                        
            "Grizzle",            
            "White",                       
    };

    private static final Random RANDOM = new Random();

    @Transactional
    public void createInitialPigeons(User user) {
        List<Pigeon> pigeons = new ArrayList<>();

        for (int i = 0; i < 10; i++) {
            String ringNumber = generateUniqueRingNumber();
            String color = getRandomColor();
            Pigeon.Sex sex = getRandomSex();
            Integer ability = generateAbility();

            Pigeon pigeon = Pigeon.builder()
                    .user(user)
                    .ringNumber(ringNumber)
                    .color(color)
                    .sex(sex)
                    .ability(ability)
                    .build();

            pigeons.add(pigeon);
        }

        pigeonRepository.saveAll(pigeons);
    }

    private String generateUniqueRingNumber() {
        String ringNumber;
        do {
            ringNumber = String.format("%02d-%05d", RANDOM.nextInt(100), RANDOM.nextInt(100000));
        } while (pigeonRepository.existsByRingNumber(ringNumber));

        return ringNumber;
    }

    private String getRandomColor() {
        return COLORS[RANDOM.nextInt(COLORS.length)];
    }

    private Pigeon.Sex getRandomSex() {
        return RANDOM.nextBoolean() ? Pigeon.Sex.MALE : Pigeon.Sex.FEMALE;
    }

    private Integer generateAbility() {
        double gaussianValue = RANDOM.nextGaussian();
        int ability = (int) (50 + gaussianValue * 16.67);
        return Math.max(1, Math.min(100, ability));
    }
}
