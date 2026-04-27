package com.example.studentprojectmanagement.controller;

import com.example.studentprojectmanagement.model.*;
import com.example.studentprojectmanagement.service.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/student")
@CrossOrigin(origins = "*")
public class StudentController {

    @Autowired
    private TaskService taskService;

    @Autowired
    private GroupService groupService;

    @Autowired
    private SubmissionService submissionService;

    @GetMapping("/tasks")
    public List<Task> getMyTasks(@RequestParam String studentUsername) {
        return taskService.getTasksForStudent(studentUsername);
    }

    @PutMapping("/tasks/{id}/status")
    public ResponseEntity<Task> updateTaskStatus(@PathVariable Long id, @RequestParam Task.TaskStatus status) {
        return ResponseEntity.ok(taskService.updateTaskStatus(id, status));
    }

    @PostMapping("/groups/{groupId}/submit")
    public ResponseEntity<Submission> submitProject(@PathVariable Long groupId, @RequestParam String url, @RequestParam(required = false) String note) {
        return ResponseEntity.ok(submissionService.submitWork(groupId, url, note));
    }

    @GetMapping("/groups")
    public List<ProjectGroup> getMyGroups(@RequestParam String studentUsername) {
        return groupService.getGroupsForStudent(studentUsername);
    }
}
