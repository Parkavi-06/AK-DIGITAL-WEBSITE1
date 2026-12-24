package com.akdigital.akdigital;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/subcategories")
public class SubcategoryController {

    private final SubcategoryRepository subcategoryRepository;

    public SubcategoryController(SubcategoryRepository subcategoryRepository) {
        this.subcategoryRepository = subcategoryRepository;
    }

    @GetMapping("/{categoryId}")
    public List<Subcategory> getSubcategories(
            @PathVariable Integer categoryId) {

        return subcategoryRepository.findByCategoryId(categoryId);
    }
}