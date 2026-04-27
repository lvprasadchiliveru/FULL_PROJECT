package com.example.studentprojectmanagement.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "tasks")
public class Task {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String title;
    private String description;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "group_id", nullable = false)
    private ProjectGroup group;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "assigned_to_id")
    private User assignedTo;
    @Enumerated(EnumType.STRING)
    private TaskStatus status;
    private LocalDateTime createdAt;
    private LocalDateTime deadline;
    public enum TaskStatus { TODO, IN_PROGRESS, COMPLETED }
    public Task() {}
    public Task(Long id, String title, String description, ProjectGroup group, User assignedTo, TaskStatus status, LocalDateTime createdAt, LocalDateTime deadline) {
        this.id = id; this.title = title; this.description = description; this.group = group; this.assignedTo = assignedTo; this.status = status; this.createdAt = createdAt; this.deadline = deadline;
    }
    public static TaskBuilder builder() { return new TaskBuilder(); }
    public static class TaskBuilder {
        private String title; private String description; private ProjectGroup group; private User assignedTo; private TaskStatus status; private LocalDateTime deadline;
        public TaskBuilder title(String title) { this.title = title; return this; }
        public TaskBuilder description(String description) { this.description = description; return this; }
        public TaskBuilder group(ProjectGroup group) { this.group = group; return this; }
        public TaskBuilder assignedTo(User assignedTo) { this.assignedTo = assignedTo; return this; }
        public TaskBuilder status(TaskStatus status) { this.status = status; return this; }
        public TaskBuilder deadline(LocalDateTime deadline) { this.deadline = deadline; return this; }
        public Task build() { return new Task(null, title, description, group, assignedTo, status, null, deadline); }
    }
    @PrePersist protected void onCreate() { createdAt = LocalDateTime.now(); }
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public ProjectGroup getGroup() { return group; }
    public void setGroup(ProjectGroup group) { this.group = group; }
    public User getAssignedTo() { return assignedTo; }
    public void setAssignedTo(User assignedTo) { this.assignedTo = assignedTo; }
    public TaskStatus getStatus() { return status; }
    public void setStatus(TaskStatus status) { this.status = status; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public LocalDateTime getDeadline() { return deadline; }
    public void setDeadline(LocalDateTime deadline) { this.deadline = deadline; }
}
