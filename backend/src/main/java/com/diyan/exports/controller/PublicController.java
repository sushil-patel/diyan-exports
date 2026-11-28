package com.diyan.exports.controller;

import com.diyan.exports.model.Category;
import com.diyan.exports.model.CompanyInfo;
import com.diyan.exports.model.Certification;
import com.diyan.exports.model.Feature;
import com.diyan.exports.model.Product;
import com.diyan.exports.model.QualityPoint;
import com.diyan.exports.repositories.CertificationRepository;
import com.diyan.exports.repositories.CompanyInfoRepository;
import com.diyan.exports.repositories.FeatureRepository;
import com.diyan.exports.repositories.QualityPointRepository;
import com.diyan.exports.service.ProductService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class PublicController {

    private final ProductService productService;
    private final CompanyInfoRepository companyInfoRepository;
    private final CertificationRepository certificationRepository;
    private final FeatureRepository featureRepository;
    private final QualityPointRepository qualityPointRepository;

    public PublicController(ProductService productService,
                            CompanyInfoRepository companyInfoRepository,
                            CertificationRepository certificationRepository,
                            FeatureRepository featureRepository,
                            QualityPointRepository qualityPointRepository) {
        this.productService = productService;
        this.companyInfoRepository = companyInfoRepository;
        this.certificationRepository = certificationRepository;
        this.featureRepository = featureRepository;
        this.qualityPointRepository = qualityPointRepository;
    }

    @GetMapping("/categories")
    public ResponseEntity<List<Category>> getCategories() {
        return ResponseEntity.ok(productService.getAllCategories());
    }

    @GetMapping("/categories/{slug}")
    public ResponseEntity<List<Product>> getProductsByCategory(@PathVariable String slug) {
        return ResponseEntity.ok(productService.getProductsByCategory(slug));
    }

    @GetMapping("/products/{slug}")
    public ResponseEntity<Product> getProductBySlug(@PathVariable String slug) {
        return productService.getProductBySlug(slug)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/company-info")
    public ResponseEntity<CompanyInfo> getCompanyInfo() {
        return companyInfoRepository.findAll().stream().findFirst()
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/certifications")
    public ResponseEntity<List<Certification>> getCertifications() {
        return ResponseEntity.ok(certificationRepository.findAll());
    }

    @GetMapping("/features")
    public ResponseEntity<List<Feature>> getFeatures() {
        return ResponseEntity.ok(featureRepository.findByOrderByDisplayOrderAsc());
    }

    @GetMapping("/quality-points")
    public ResponseEntity<List<QualityPoint>> getQualityPoints() {
        return ResponseEntity.ok(qualityPointRepository.findByOrderByDisplayOrderAsc());
    }
}
