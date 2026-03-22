package com.fitness.platform.controller;

import com.fitness.platform.entity.User;
import com.fitness.platform.entity.Workout;
import com.fitness.platform.service.WorkoutService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/workouts")
@RequiredArgsConstructor
public class WorkoutController {

    private final WorkoutService service;

    @PostMapping
    public ResponseEntity<Workout> createWorkout(
            @RequestBody Workout workout,
            @AuthenticationPrincipal User user
    ) {
        return ResponseEntity.ok(service.createWorkout(workout, user));
    }

    @GetMapping
    public ResponseEntity<List<Workout>> getUserWorkouts(
            @AuthenticationPrincipal User user
    ) {
        return ResponseEntity.ok(service.getUserWorkouts(user.getId()));
    }

    @GetMapping("/all")
    public ResponseEntity<List<Workout>> getAllWorkouts(
            @AuthenticationPrincipal User user
    ) {
        // Assume ONLY Admins can reach here because of method-level security or custom check
        // For now, returning all workouts
        if(user.getRole().name().equals("ADMIN")) {
            return ResponseEntity.ok(service.getAllWorkouts());
        }
        return ResponseEntity.status(403).build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteWorkout(
            @PathVariable Long id
    ) {
        service.deleteWorkout(id);
        return ResponseEntity.ok().build();
    }
}
