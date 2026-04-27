package com.example.studentprojectmanagement.repository;

import com.example.studentprojectmanagement.model.Project;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProjectRepository extends JpaRepository<Project, Long> {}
