package com.akdigital.akdigital;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface DesignRepository extends JpaRepository<Design, Integer> {

    List<Design> findByCategoryId(Integer categoryId);

    List<Design> findBySubcategoryId(Integer subcategoryId);
}