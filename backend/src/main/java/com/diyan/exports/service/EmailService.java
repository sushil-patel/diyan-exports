package com.diyan.exports.service;

import com.diyan.exports.model.Enquiry;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    private static final Logger logger = LoggerFactory.getLogger(EmailService.class);

    public void sendEnquiryNotification(Enquiry enquiry) {
        logger.info("New enquiry saved (id={}, name={}, email={})",
                enquiry.getId(),
                sanitizeForLog(enquiry.getName()),
                sanitizeForLog(enquiry.getEmail()));
    }

    private String sanitizeForLog(String value) {
        if (value == null) {
            return "";
        }
        return value.replaceAll("[\\r\\n\\t]", " ").trim();
    }
}
