package com.color.springboot.controller;

import com.color.springboot.entity.ColorUpdate;
import com.color.springboot.repository.ColorUpdateRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/color-updates")
@CrossOrigin(origins = "http://localhost:4200")
public class ColorUpdateController {

    private final ColorUpdateRepository updateRepository;

    public ColorUpdateController(ColorUpdateRepository updateRepository) {
        this.updateRepository = updateRepository;
    }

    @PostMapping
    public ColorUpdate saveUpdate(@RequestBody ColorUpdate update) {
        return updateRepository.save(update);
    }

    @GetMapping("/{username}")
    public List<ColorUpdate> getUpdatesByUsername(@PathVariable String username) {
        return updateRepository.findByUsername(username);
    }

    @DeleteMapping("/{username}")
    public void deleteUpdatesByUsername(@PathVariable String username) {
        updateRepository.deleteByUsername(username);
    }
}
