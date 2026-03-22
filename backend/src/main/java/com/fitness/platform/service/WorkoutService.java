package com.fitness.platform.service;

import com.fitness.platform.entity.User;
import com.fitness.platform.entity.Workout;
import com.fitness.platform.repository.WorkoutRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class WorkoutService {

    private final WorkoutRepository repository;

    public Workout createWorkout(Workout workout, User user) {
        workout.setUser(user);
        if (workout.getDate() == null) {
            workout.setDate(LocalDateTime.now());
        }
        return repository.save(workout);
    }

    public List<Workout> getUserWorkouts(Long userId) {
        return repository.findByUserId(userId);
    }
    
    public List<Workout> getAllWorkouts() {
        return repository.findAll();
    }
    
    public void deleteWorkout(Long id) {
        repository.deleteById(id);
    }
}
