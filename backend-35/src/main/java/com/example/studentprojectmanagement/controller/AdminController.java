package com.example.studentprojectmanagement.controller;

import com.example.studentprojectmanagement.model.*;
import com.example.studentprojectmanagement.service.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Set;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "*")
public class AdminController {

    @Autowired
    private ProjectService projectService;

    @Autowired
    private GroupService groupService;

    @Autowired
    private SubmissionService submissionService;

    @Autowired
    private TaskService taskService;

    @PostMapping("/projects")
    public ResponseEntity<Project> createProject(@RequestBody Project project, @RequestParam String teacherUsername) {
        return ResponseEntity.ok(projectService.createProject(project, teacherUsername));
    }

    @GetMapping("/projects")
    public List<Project> getAllProjects() {
        return projectService.getAllProjects();
    }

    @PostMapping("/groups")
    public ResponseEntity<ProjectGroup> createGroup(@RequestParam Long projectId, @RequestParam String groupName, @RequestBody Set<Long> studentIds) {
        return ResponseEntity.ok(groupService.createGroup(projectId, groupName, studentIds));
    }

    @PostMapping("/tasks")
    public ResponseEntity<Task> assignTask(@RequestBody Task task) {
        return ResponseEntity.ok(taskService.saveTask(task));
    }

    @GetMapping("/submissions")
    public List<Submission> getAllSubmissions() {
        return submissionService.getAllSubmissions();
    }

    @PutMapping("/submissions/{id}/grade")
    public ResponseEntity<Submission> gradeSubmission(@PathVariable Long id, @RequestParam Integer grade, @RequestParam String feedback) {
        return ResponseEntity.ok(submissionService.gradeSubmission(id, grade, feedback));
    }
}
