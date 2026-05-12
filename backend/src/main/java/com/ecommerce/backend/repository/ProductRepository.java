package com.ecommerce.backend.repository;

import com.ecommerce.backend.model.Product;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class ProductRepository {

    @Autowired
    JdbcTemplate jdbcTemplate;

    public List<Product> getAllProducts(){

        String sql = "SELECT * FROM products";

        return jdbcTemplate.query(sql,(rs,rowNum)->{

            Product p = new Product();

            p.setId(rs.getInt("id"));

            p.setName(rs.getString("name"));

            p.setDescription(rs.getString("description"));

            p.setPrice(rs.getDouble("price"));

            p.setImageUrl(rs.getString("image_url"));

            // CATEGORY

            p.setCategory(
            rs.getString("category"));

            // RATING

            p.setRating(
            rs.getDouble("rating"));

            return p;
        });
    }
}