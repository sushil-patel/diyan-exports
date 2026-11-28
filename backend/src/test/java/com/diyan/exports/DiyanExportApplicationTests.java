package com.diyan.exports;

import com.diyan.exports.model.Category;
import com.diyan.exports.model.CompanyInfo;
import com.diyan.exports.model.Enquiry;
import com.diyan.exports.model.Product;
import com.diyan.exports.repositories.CategoryRepository;
import com.diyan.exports.repositories.CompanyInfoRepository;
import com.diyan.exports.repositories.EnquiryRepository;
import com.diyan.exports.repositories.ProductRepository;
import org.flywaydb.core.Flyway;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;
import java.util.Map;

import static org.hamcrest.Matchers.hasSize;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.httpBasic;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class DiyanExportApplicationTests {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private CompanyInfoRepository companyInfoRepository;

    @Autowired
    private EnquiryRepository enquiryRepository;

    @Autowired
    private Flyway flyway;

    @BeforeEach
    void setUp() {
        enquiryRepository.deleteAll();
        productRepository.deleteAll();
        categoryRepository.deleteAll();
        companyInfoRepository.deleteAll();

        Category spices = new Category();
        spices.setName("Spices");
        spices.setSlug("spices");
        spices.setUrl("images/spices.jpg");
        spices = categoryRepository.save(spices);

        Product cumin = new Product();
        cumin.setCategory(spices);
        cumin.setName("CUMIN SEEDS");
        cumin.setSlug("cumin-seeds");
        cumin.setDescription("Premium cumin seeds");
        cumin.setSpecifications(Map.of("Purity", "99% Min"));
        productRepository.save(cumin);

        CompanyInfo info = new CompanyInfo();
        info.setRegisteredOfficeAddress("Mehsana, Gujarat, India.");
        info.setHeadOfficeAddress("Mehsana, Gujarat, India.");
        info.setContactNumbers(List.of("+91 9904061671"));
        info.setEmails(List.of("inquiry@diyanexports.com"));
        info.setWebsite("www.diyanexports.com");
        companyInfoRepository.save(info);
    }

    @Test
    void publicCatalogAndHealthEndpointsAreAccessible() throws Exception {
        mockMvc.perform(get("/actuator/health"))
                .andExpect(status().isOk());

        mockMvc.perform(get("/api/categories"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].slug").value("spices"));

        mockMvc.perform(get("/api/categories/spices"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].slug").value("cumin-seeds"));

        mockMvc.perform(get("/api/products/cumin-seeds"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("CUMIN SEEDS"));

        mockMvc.perform(get("/api/company-info"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.website").value("www.diyanexports.com"));
    }

    @Test
    void enquiryEndpointIsPublicAndValidatesInput() throws Exception {
        String validPayload = """
                {
                  "name": "Alice Buyer",
                  "email": "alice@example.com",
                  "tel": "+1 555 0100",
                  "address": "London, UK",
                  "message": "Quote for 10 MT Cumin Seeds"
                }
                """;

        mockMvc.perform(post("/api/enquiries")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"name\":\"A\",\"email\":\"not-an-email\",\"tel\":\"abc\",\"message\":\"short\"}"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.details.name").exists())
                .andExpect(jsonPath("$.details.email").exists())
                .andExpect(jsonPath("$.details.tel").exists())
                .andExpect(jsonPath("$.details.message").exists());

        mockMvc.perform(post("/api/enquiries")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(validPayload))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.name").value("Alice Buyer"));
    }

    @Test
    void adminAndActuatorEndpointsRequireAdminRole() throws Exception {
        mockMvc.perform(get("/actuator"))
                .andExpect(status().isUnauthorized());

        mockMvc.perform(get("/admin/enquiries"))
                .andExpect(status().isUnauthorized());

        mockMvc.perform(get("/admin/enquiries")
                        .with(httpBasic("test_admin_user", "wrong_pass")))
                .andExpect(status().isUnauthorized());

        mockMvc.perform(get("/admin/enquiries")
                        .with(httpBasic("test_admin_user", "test_admin_pass")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(0)));
    }

    @Test
    void flywaySeedsOnceAndPreservesEditsDeletionsAndSequences() {
        flyway.clean();
        flyway.migrate();

        assertEquals(8, categoryRepository.count());
        assertEquals(32, productRepository.count());
        assertEquals(1, companyInfoRepository.count());

        Category newCategory = new Category();
        newCategory.setName("Test Spices");
        newCategory.setSlug("test-spices");
        newCategory.setUrl("images/test.png");
        Category savedCategory = categoryRepository.save(newCategory);
        assertNotNull(savedCategory.getId());
        assertTrue(savedCategory.getId() > 8);

        Product newProduct = new Product();
        newProduct.setCategory(savedCategory);
        newProduct.setName("Test Cardamom");
        newProduct.setSlug("test-cardamom");
        newProduct.setDescription("Fresh cardamom");
        newProduct.setSpecifications(Map.of("Grade", "A"));
        Product savedProduct = productRepository.save(newProduct);
        assertNotNull(savedProduct.getId());
        assertTrue(savedProduct.getId() > 32);

        Enquiry newEnquiry = new Enquiry();
        newEnquiry.setName("Seq Check");
        newEnquiry.setEmail("seq@example.com");
        newEnquiry.setMessage("Checking enquiry sequence");
        Enquiry savedEnquiry = enquiryRepository.save(newEnquiry);
        assertNotNull(savedEnquiry.getId());
        assertTrue(savedEnquiry.getId() >= 1);

        Product cumin = productRepository.findBySlug("cumin-seeds").orElseThrow();
        cumin.setDescription("Updated by admin");
        productRepository.save(cumin);

        Product dill = productRepository.findBySlug("dill-seeds").orElseThrow();
        productRepository.delete(dill);

        flyway.migrate();

        assertEquals("Updated by admin", productRepository.findBySlug("cumin-seeds").orElseThrow().getDescription());
        assertTrue(productRepository.findBySlug("dill-seeds").isEmpty());
    }
}
