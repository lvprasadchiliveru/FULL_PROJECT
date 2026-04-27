package com.example.studentprojectmanagement.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import java.util.Set;

@Entity
@Table(name = "project_groups")
public class ProjectGroup {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String groupName;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "project_id", nullable = false)
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
    private Project project;
    @ManyToMany
    @JoinTable(name = "group_members", joinColumns = @JoinColumn(name = "group_id"), inverseJoinColumns = @JoinColumn(name = "user_id"))
    @JsonIgnoreProperties({"password", "hibernateLazyInitializer", "handler"})
    private Set<User> members;
    private String submissionLink;
    private String status;
    public ProjectGroup() {}
    public ProjectGroup(Long id, String groupName, Project project, Set<User> members, String submissionLink, String status) {
        this.id = id; this.groupName = groupName; this.project = project; this.members = members; this.submissionLink = submissionLink; this.status = status;
    }
    public static ProjectGroupBuilder builder() { return new ProjectGroupBuilder(); }
    public static class ProjectGroupBuilder {
        private String groupName; private Project project; private Set<User> members; private String status;
        public ProjectGroupBuilder groupName(String groupName) { this.groupName = groupName; return this; }
        public ProjectGroupBuilder project(Project project) { this.project = project; return this; }
        public ProjectGroupBuilder members(Set<User> members) { this.members = members; return this; }
        public ProjectGroupBuilder status(String status) { this.status = status; return this; }
        public ProjectGroup build() { return new ProjectGroup(null, groupName, project, members, null, status); }
    }
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getGroupName() { return groupName; }
    public void setGroupName(String groupName) { this.groupName = groupName; }
    public Project getProject() { return project; }
    public void setProject(Project project) { this.project = project; }
    public Set<User> getMembers() { return members; }
    public void setMembers(Set<User> members) { this.members = members; }
    public String getSubmissionLink() { return submissionLink; }
    public void setSubmissionLink(String submissionLink) { this.submissionLink = submissionLink; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}
