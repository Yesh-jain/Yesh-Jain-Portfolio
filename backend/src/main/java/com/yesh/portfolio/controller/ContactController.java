package com.yesh.portfolio.controller;

import com.yesh.portfolio.model.ContactMessage;
import com.yesh.portfolio.repository.ContactRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import java.time.LocalDateTime;

@RestController
@RequestMapping("/api/contact")
public class ContactController {

    private final ContactRepository contactRepository;

    @Autowired
    public ContactController(ContactRepository contactRepository) {
        this.contactRepository = contactRepository;
    }

    @PostMapping
    public ResponseEntity<?> submitContactMessage(@RequestBody ContactMessage contactMessage) {
        if (contactMessage.getName() == null || contactMessage.getName().trim().isEmpty() ||
            contactMessage.getEmail() == null || contactMessage.getEmail().trim().isEmpty() ||
            contactMessage.getMessage() == null || contactMessage.getMessage().trim().isEmpty()) {
            return ResponseEntity.badRequest().body("Name, email, and message are required parameters.");
        }

        // Set server timestamp
        contactMessage.setTimestamp(LocalDateTime.now());
        ContactMessage saved = contactRepository.save(contactMessage);

        return ResponseEntity.ok(saved);
    }
}
