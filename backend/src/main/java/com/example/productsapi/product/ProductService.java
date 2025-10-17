package com.example.productsapi.product;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.NoSuchElementException;

@Service
public class ProductService {
    private final ProductRepository repository;

    public ProductService(ProductRepository repository) {
        this.repository = repository;
    }

    public Page<Product> list(String q, Pageable pageable) {
        if (q == null || q.isBlank()) {
            return repository.findAll(pageable);
        }
        return repository.findByTitleContainingIgnoreCaseOrVendorContainingIgnoreCase(q, q, pageable);
    }

    public Product get(Long id) {
        return repository.findById(id).orElseThrow(() -> new NoSuchElementException("Product not found"));
    }

    public Product create(Product product) {
        product.setId(null);
        return repository.save(product);
    }

    public Product update(Long id, Product update) {
        Product existing = get(id);
        existing.setTitle(update.getTitle());
        existing.setVendor(update.getVendor());
        existing.setHandle(update.getHandle());
        existing.setPrice(update.getPrice());
        existing.setImageUrl(update.getImageUrl());
        return repository.save(existing);
    }

    public boolean delete(Long id) {
        if (!repository.existsById(id)) {
            return false; // idempotent delete
        }
        repository.deleteById(id);
        return true;
    }
}


