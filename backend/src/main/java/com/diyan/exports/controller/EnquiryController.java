package com.diyan.exports.controller;

import com.diyan.exports.dto.EnquiryRequest;
import com.diyan.exports.model.Enquiry;
import com.diyan.exports.service.EnquiryService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/enquiries")
public class EnquiryController {

    private final EnquiryService enquiryService;

    public EnquiryController(EnquiryService enquiryService) {
        this.enquiryService = enquiryService;
    }

    @PostMapping
    public ResponseEntity<Enquiry> submitEnquiry(@Valid @RequestBody EnquiryRequest request) {
        Enquiry enquiry = new Enquiry();
        enquiry.setName(request.getName().trim());
        enquiry.setAddress(trimToNull(request.getAddress()));
        enquiry.setEmail(request.getEmail().trim());
        enquiry.setTel(trimToNull(request.getTel()));
        enquiry.setMessage(request.getMessage().trim());
        
        Enquiry saved = enquiryService.saveEnquiry(enquiry);
        return new ResponseEntity<>(saved, HttpStatus.CREATED);
    }

    private static String trimToNull(String value) {
        if (value == null) {
            return null;
        }
        String trimmed = value.trim();
        return trimmed.isEmpty() ? null : trimmed;
    }
}
