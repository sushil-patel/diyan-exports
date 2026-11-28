package com.diyan.exports.model;

import com.diyan.exports.audit.Auditable;
import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.Setter;

@Entity
@Getter
@Setter
public class Certification extends Auditable {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Setter(AccessLevel.NONE)
    @Column(name = "certification_id")
    private Long id;

    @Column(nullable = false, unique = true)
    private String certId;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String authority;

    @Column(nullable = false)
    private String certNumber;

    @Column(columnDefinition = "TEXT")
    private String scope;

    @Column(nullable = false)
    private String validUntil;

    @Column(columnDefinition = "TEXT")
    private String details;
}
