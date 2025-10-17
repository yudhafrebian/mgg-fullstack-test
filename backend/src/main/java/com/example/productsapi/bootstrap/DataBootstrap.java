package com.example.productsapi.bootstrap;

import com.example.productsapi.product.Product;
import com.example.productsapi.product.ProductRepository;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.io.InputStream;
import java.math.BigDecimal;
import java.net.URL;
import java.util.ArrayList;
import java.util.List;

@Component
@Transactional
public class DataBootstrap implements ApplicationRunner {
    private static final Logger log = LoggerFactory.getLogger(DataBootstrap.class);
    private final ProductRepository repository;
    private final ObjectMapper objectMapper = new ObjectMapper();

    public DataBootstrap(ProductRepository repository) {
        this.repository = repository;
    }

    @Override
    public void run(ApplicationArguments args) throws Exception {
        if (repository.count() > 0) {
            return;
        }

        try {
            URL url = new URL("https://famme.no/products.json");
            try (InputStream is = url.openStream()) {
                ProductsResponse response = objectMapper.readValue(is, ProductsResponse.class);
                List<Product> toSave = new ArrayList<>();
                for (ExternalProduct ep : response.products) {
                    Product p = new Product();
                    p.setTitle(ep.title);
                    p.setVendor(ep.vendor);
                    p.setHandle(ep.handle);
                    if (ep.variants != null && !ep.variants.isEmpty()) {
                        try {
                            String priceStr = ep.variants.get(0).price;
                            if (priceStr != null && !priceStr.isBlank()) {
                                p.setPrice(new BigDecimal(priceStr));
                            }
                        } catch (Exception ignored) {}
                    }
                    if (ep.images != null && !ep.images.isEmpty()) {
                        p.setImageUrl(ep.images.get(0).src);
                    }
                    toSave.add(p);
                    if (toSave.size() >= 50) break; // limit import size
                }
                repository.saveAll(toSave);
                log.info("Imported {} products from public API", toSave.size());
            }
        } catch (Exception e) {
            log.warn("Failed to import products from public API: {}", e.getMessage());
        }
    }

    // DTOs to deserialize external API
    static class ProductsResponse {
        public List<ExternalProduct> products;
    }

    @JsonIgnoreProperties(ignoreUnknown = true)
    static class ExternalProduct {
        public String title;
        public String vendor;
        public String handle;
        public List<ExternalVariant> variants;
        public List<ExternalImage> images;
    }

    @JsonIgnoreProperties(ignoreUnknown = true)
    static class ExternalVariant {
        public String price;
    }

    @JsonIgnoreProperties(ignoreUnknown = true)
    static class ExternalImage {
        public String src;
    }
}


