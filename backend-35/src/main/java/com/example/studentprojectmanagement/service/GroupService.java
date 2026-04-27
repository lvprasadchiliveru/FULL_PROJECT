package com.example.studentprojectmanagement.service;

import com.example.studentprojectmanagement.model.Project;
import com.example.studentprojectmanagement.model.ProjectGroup;
import com.example.studentprojectmanagement.model.User;
import com.example.studentprojectmanagement.repository.ProjectGroupRepository;
import com.example.studentprojectmanagement.repository.ProjectRepository;
import com.example.studentprojectmanagement.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class GroupService {

    @Autowired
    private ProjectGroupRepository groupRepository;

    @Autowired
    private ProjectRepository projectRepository;

    @Autowired
    private UserRepository userRepository;

    public ProjectGroup createGroup(Long projectId, String groupName, Set<Long> studentIds) {
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new RuntimeException("Project not found"));
        
        Set<User> members = studentIds.stream()
                .map(id -> userRepository.findById(id).orElseThrow(() -> new RuntimeException("Student not found: " + id)))
                .collect(Collectors.toSet());

        ProjectGroup group = ProjectGroup.builder()
                .groupName(groupName)
                .project(project)
                .members(members)
                .status("IN_PROGRESS")
                .build();
                
        return groupRepository.save(group);
    }

    public List<ProjectGroup> getGroupsForStudent(String username) {
        User student = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Student not found"));
        return groupRepository.findByMembersContaining(student);
    }
}
