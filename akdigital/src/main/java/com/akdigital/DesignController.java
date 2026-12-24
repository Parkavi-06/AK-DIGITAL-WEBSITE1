package com.akdigital.akdigital;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/designs")
public class DesignController {

    private final DesignRepository designRepository;

    public DesignController(DesignRepository designRepository) {
        this.designRepository = designRepository;
    }

    @GetMapping
    public List<Design> getAllDesigns() {
        return designRepository.findAll();
    }

    @GetMapping("/category/{categoryId}")
    public List<Design> getDesignsByCategory(
            @PathVariable Integer categoryId) {
        return designRepository.findByCategoryId(categoryId);
    }

    @GetMapping("/subcategory/{subcategoryId}")
    public List<Design> getDesignsBySubcategory(
            @PathVariable Integer subcategoryId) {
        return designRepository.findBySubcategoryId(subcategoryId);
    }
}