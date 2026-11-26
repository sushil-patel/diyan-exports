package com.diyan.exports.controller;

import com.diyan.exports.model.Enquiry;
import com.diyan.exports.repositories.EnquiryRepository;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/admin")
public class AdminController {

    private final EnquiryRepository enquiryRepository;

    public AdminController(EnquiryRepository enquiryRepository) {
        this.enquiryRepository = enquiryRepository;
    }

    public record AdminEnquiryResponse(
            Long id,
            String name,
            String email,
            String tel,
            String address,
            String message,
            LocalDateTime createdAt
    ) {
        static AdminEnquiryResponse from(Enquiry enquiry) {
            return new AdminEnquiryResponse(
                    enquiry.getId(),
                    enquiry.getName(),
                    enquiry.getEmail(),
                    enquiry.getTel(),
                    enquiry.getAddress(),
                    enquiry.getMessage(),
                    enquiry.getCreatedAt()
            );
        }
    }

    @GetMapping("/enquiries")
    public ResponseEntity<List<AdminEnquiryResponse>> getEnquiries() {
        List<AdminEnquiryResponse> enquiries = enquiryRepository
                .findAll(Sort.by(Sort.Direction.DESC, "createdAt", "id"))
                .stream()
                .map(AdminEnquiryResponse::from)
                .toList();
        return ResponseEntity.ok(enquiries);
    }
}
