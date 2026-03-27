package com.color.springboot.repository;

import com.color.springboot.entity.ColorUpdate;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ColorUpdateRepository extends JpaRepository<ColorUpdate, Long> {
    List<ColorUpdate> findByUsername(String username);
    void deleteByUsername(String username);
}
