package com.kakeibo.controller

import com.kakeibo.dto.*
import com.kakeibo.entity.TransactionType
import com.kakeibo.security.JwtService
import com.kakeibo.service.CategoryService
import com.kakeibo.service.UserService
import jakarta.validation.Valid
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*
import java.util.UUID

@RestController
@RequestMapping("/api/categories")
class CategoryController(
    private val categoryService: CategoryService,
    private val userService: UserService,
    private val jwtService: JwtService
) {
    
    @GetMapping
    fun getCategories(
        @RequestHeader("Authorization") authHeader: String,
        @RequestParam(required = false) type: TransactionType?
    ): ResponseEntity<List<CategoryResponseDto>> {
        val user = getUserFromToken(authHeader)
        val categories = if (type != null) {
            categoryService.getCategoriesByType(user, type)
        } else {
            categoryService.getCategoriesByUser(user)
        }
        return ResponseEntity.ok(categories)
    }
    
    @GetMapping("/{id}")
    fun getCategory(
        @RequestHeader("Authorization") authHeader: String,
        @PathVariable id: UUID
    ): ResponseEntity<CategoryResponseDto> {
        val user = getUserFromToken(authHeader)
        val category = categoryService.getCategory(user, id)
        return ResponseEntity.ok(category)
    }
    
    @PostMapping
    fun createCategory(
        @RequestHeader("Authorization") authHeader: String,
        @Valid @RequestBody createDto: CategoryCreateDto
    ): ResponseEntity<CategoryResponseDto> {
        val user = getUserFromToken(authHeader)
        val category = categoryService.createCategory(user, createDto)
        return ResponseEntity.status(HttpStatus.CREATED).body(category)
    }
    
    @PutMapping("/{id}")
    fun updateCategory(
        @RequestHeader("Authorization") authHeader: String,
        @PathVariable id: UUID,
        @Valid @RequestBody updateDto: CategoryUpdateDto
    ): ResponseEntity<CategoryResponseDto> {
        val user = getUserFromToken(authHeader)
        val category = categoryService.updateCategory(user, id, updateDto)
        return ResponseEntity.ok(category)
    }
    
    @DeleteMapping("/{id}")
    fun deleteCategory(
        @RequestHeader("Authorization") authHeader: String,
        @PathVariable id: UUID
    ): ResponseEntity<Void> {
        val user = getUserFromToken(authHeader)
        categoryService.deleteCategory(user, id)
        return ResponseEntity.noContent().build()
    }
    
    private fun getUserFromToken(authHeader: String): com.kakeibo.entity.User {
        val token = authHeader.substring(7)
        val email = jwtService.extractUsername(token)
        return userService.findByEmail(email)
    }
}