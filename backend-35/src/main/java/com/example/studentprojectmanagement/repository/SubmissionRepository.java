package com.example.studentprojectmanagement.repository;

import com.example.studentprojectmanagement.model.ProjectGroup;
import com.example.studentprojectmanagement.model.Submission;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface SubmissionRepository extends JpaRepository<Submission, Long> {
    Optional<Submission> findByGroup(ProjectGroup group);
}
