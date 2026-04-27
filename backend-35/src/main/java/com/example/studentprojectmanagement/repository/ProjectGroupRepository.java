package com.example.studentprojectmanagement.repository;

import com.example.studentprojectmanagement.model.ProjectGroup;
import com.example.studentprojectmanagement.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ProjectGroupRepository extends JpaRepository<ProjectGroup, Long> {
    List<ProjectGroup> findByMembersContaining(User user);
}
