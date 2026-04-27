package com.example.studentprojectmanagement.repository;

import com.example.studentprojectmanagement.model.Task;
import com.example.studentprojectmanagement.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TaskRepository extends JpaRepository<Task, Long> {
    List<Task> findByAssignedTo(User user);
}
