package com.example.studentprojectmanagement.service;

import com.example.studentprojectmanagement.model.ProjectGroup;
import com.example.studentprojectmanagement.model.Submission;
import com.example.studentprojectmanagement.repository.ProjectGroupRepository;
import com.example.studentprojectmanagement.repository.SubmissionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SubmissionService {

    @Autowired
    private SubmissionRepository submissionRepository;

    @Autowired
    private ProjectGroupRepository groupRepository;

    public Submission submitWork(Long groupId, String url, String note) {
        ProjectGroup group = groupRepository.findById(groupId)
                .orElseThrow(() -> new RuntimeException("Group not found"));

        Submission submission = submissionRepository.findByGroup(group).orElse(new Submission());
        submission.setGroup(group);
        submission.setSubmissionContentUrl(url);
        submission.setStudentNote(note);
        if (submission.getSubmittedAt() == null) {
            submission.setSubmittedAt(java.time.LocalDateTime.now());
        }

        group.setStatus("SUBMITTED");
        groupRepository.save(group);

        return submissionRepository.save(submission);
    }

    public List<Submission> getAllSubmissions() {
        return submissionRepository.findAll();
    }

    public Submission gradeSubmission(Long submissionId, Integer grade, String feedback) {
        Submission submission = submissionRepository.findById(submissionId)
                .orElseThrow(() -> new RuntimeException("Submission not found"));
        submission.setGrade(grade);
        submission.setFeedback(feedback);
        submission.setReviewedAt(java.time.LocalDateTime.now());
        return submissionRepository.save(submission);
    }
}
