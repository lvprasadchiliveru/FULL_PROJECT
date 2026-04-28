package com.example.studentprojectmanagement.controller;

import com.example.studentprojectmanagement.dto.AuthRequest;
import com.example.studentprojectmanagement.dto.AuthResponse;
import com.example.studentprojectmanagement.dto.RegisterRequest;
import com.example.studentprojectmanagement.model.User;
import com.example.studentprojectmanagement.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private UserService userService;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody AuthRequest authRequest) {
        Optional<User> userOpt = userService.findByUsername(authRequest.getUsername());
        if (userOpt.isPresent() && userOpt.get().getPassword().equals(authRequest.getPassword())) {
            User user = userOpt.get();
            return ResponseEntity.ok(new AuthResponse("dummy-jwt-token", user.getRole().name(), user.getName()));
        }
        return ResponseEntity.status(401).body("Invalid credentials");
    }

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@RequestBody RegisterRequest registerRequest) {
        if (userService.existsByUsername(registerRequest.getUsername())) {
            return ResponseEntity.badRequest().body("Username already exists");
        }
        User.Role role;
        try {
            role = User.Role.valueOf(registerRequest.getRole().toUpperCase());
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body("Invalid role. Must be ADMIN, TEACHER, or STUDENT");
        }
        User user = User.builder()
                .username(registerRequest.getUsername())
                .password(registerRequest.getPassword())
                .name(registerRequest.getName())
                .role(role)
                .build();
        userService.saveUser(user);
        return ResponseEntity.ok("User registered successfully");
    }
}
