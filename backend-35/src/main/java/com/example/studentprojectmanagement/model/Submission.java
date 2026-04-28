package com.example.studentprojectmanagement.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "root_submissions")
public class Submission {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "group_id", unique = true, nullable = false)
    private ProjectGroup group;
    private String submissionContentUrl;
    private String studentNote;
    private String feedback;
    private Integer grade;
    private LocalDateTime submittedAt;
    private LocalDateTime reviewedAt;
    public Submission() {}
    public Submission(Long id, ProjectGroup group, String submissionContentUrl, String studentNote, String feedback, Integer grade, LocalDateTime submittedAt, LocalDateTime reviewedAt) {
        this.id = id; this.group = group; this.submissionContentUrl = submissionContentUrl; this.studentNote = studentNote; this.feedback = feedback; this.grade = grade; this.submittedAt = submittedAt; this.reviewedAt = reviewedAt;
    }
    public static SubmissionBuilder builder() { return new SubmissionBuilder(); }
    public static class SubmissionBuilder {
        private ProjectGroup group; private String submissionContentUrl; private String studentNote; private String feedback; private Integer grade;
        public SubmissionBuilder group(ProjectGroup group) { this.group = group; return this; }
        public SubmissionBuilder submissionContentUrl(String submissionContentUrl) { this.submissionContentUrl = submissionContentUrl; return this; }
        public SubmissionBuilder studentNote(String studentNote) { this.studentNote = studentNote; return this; }
        public SubmissionBuilder feedback(String feedback) { this.feedback = feedback; return this; }
        public SubmissionBuilder grade(Integer grade) { this.grade = grade; return this; }
        public Submission build() { return new Submission(null, group, submissionContentUrl, studentNote, feedback, grade, null, null); }
    }
    @PrePersist protected void onSubmission() { if (submittedAt == null) submittedAt = LocalDateTime.now(); }
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public ProjectGroup getGroup() { return group; }
    public void setGroup(ProjectGroup group) { this.group = group; }
    public String getSubmissionContentUrl() { return submissionContentUrl; }
    public void setSubmissionContentUrl(String submissionContentUrl) { this.submissionContentUrl = submissionContentUrl; }
    public String getStudentNote() { return studentNote; }
    public void setStudentNote(String studentNote) { this.studentNote = studentNote; }
    public String getFeedback() { return feedback; }
    public void setFeedback(String feedback) { this.feedback = feedback; }
    public Integer getGrade() { return grade; }
    public void setGrade(Integer grade) { this.grade = grade; }
    public LocalDateTime getSubmittedAt() { return submittedAt; }
    public void setSubmittedAt(LocalDateTime submittedAt) { this.submittedAt = submittedAt; }
    public LocalDateTime getReviewedAt() { return reviewedAt; }
    public void setReviewedAt(LocalDateTime reviewedAt) { this.reviewedAt = reviewedAt; }
}
