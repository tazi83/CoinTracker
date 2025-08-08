package com.kakeibo.service

import com.kakeibo.dto.*
import com.kakeibo.entity.Category
import com.kakeibo.entity.TransactionType
import com.kakeibo.entity.User
import com.kakeibo.exception.CategoryNotFoundException
import com.kakeibo.exception.ForbiddenException
import com.kakeibo.repository.CategoryRepository
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import java.util.UUID

@Service
@Transactional
class CategoryService(
    private val categoryRepository: CategoryRepository
) {
    
    fun createCategory(user: User, createDto: CategoryCreateDto): CategoryResponseDto {
        val category = Category(
            user = user,
            name = createDto.name,
            type = createDto.type,
            icon = createDto.icon,
            color = createDto.color,
            isDefault = false
        )
        
        val savedCategory = categoryRepository.save(category)
        return toResponseDto(savedCategory)
    }
    
    fun getCategoriesByUser(user: User): List<CategoryResponseDto> {
        return categoryRepository.findByUser(user).map { toResponseDto(it) }
    }
    
    fun getCategoriesByType(user: User, type: TransactionType): List<CategoryResponseDto> {
        return categoryRepository.findByUserAndType(user, type).map { toResponseDto(it) }
    }
    
    fun getCategory(user: User, categoryId: UUID): CategoryResponseDto {
        val category = findCategoryByUserAndId(user, categoryId)
        return toResponseDto(category)
    }
    
    fun updateCategory(user: User, categoryId: UUID, updateDto: CategoryUpdateDto): CategoryResponseDto {
        val category = findCategoryByUserAndId(user, categoryId)
        
        if (category.isDefault) {
            throw ForbiddenException("デフォルトカテゴリは編集できません")
        }
        
        val updatedCategory = category.copy(
            name = updateDto.name ?: category.name,
            icon = updateDto.icon ?: category.icon,
            color = updateDto.color ?: category.color
        )
        
        val savedCategory = categoryRepository.save(updatedCategory)
        return toResponseDto(savedCategory)
    }
    
    fun deleteCategory(user: User, categoryId: UUID) {
        val category = findCategoryByUserAndId(user, categoryId)
        
        if (category.isDefault) {
            throw ForbiddenException("デフォルトカテゴリは削除できません")
        }
        
        if (category.transactions.isNotEmpty()) {
            throw ForbiddenException("取引が存在するカテゴリは削除できません")
        }
        
        categoryRepository.delete(category)
    }
    
    fun createDefaultCategories(user: User) {
        val defaultCategories = listOf(
            // 支出カテゴリ
            Category(user = user, name = "食費", type = TransactionType.expense, icon = "🍽️", color = "#FF6B6B", isDefault = true),
            Category(user = user, name = "交通費", type = TransactionType.expense, icon = "🚃", color = "#4ECDC4", isDefault = true),
            Category(user = user, name = "日用品", type = TransactionType.expense, icon = "🧺", color = "#45B7D1", isDefault = true),
            Category(user = user, name = "光熱費", type = TransactionType.expense, icon = "💡", color = "#F7DC6F", isDefault = true),
            Category(user = user, name = "通信費", type = TransactionType.expense, icon = "📱", color = "#BB8FCE", isDefault = true),
            Category(user = user, name = "娯楽", type = TransactionType.expense, icon = "🎮", color = "#F8B500", isDefault = true),
            Category(user = user, name = "医療費", type = TransactionType.expense, icon = "🏥", color = "#52C41A", isDefault = true),
            Category(user = user, name = "その他", type = TransactionType.expense, icon = "📝", color = "#95A5A6", isDefault = true),
            
            // 収入カテゴリ
            Category(user = user, name = "給与", type = TransactionType.income, icon = "💰", color = "#2ECC71", isDefault = true),
            Category(user = user, name = "賞与", type = TransactionType.income, icon = "🎁", color = "#3498DB", isDefault = true),
            Category(user = user, name = "副収入", type = TransactionType.income, icon = "💼", color = "#9B59B6", isDefault = true),
            Category(user = user, name = "その他収入", type = TransactionType.income, icon = "📈", color = "#1ABC9C", isDefault = true)
        )
        
        categoryRepository.saveAll(defaultCategories)
    }
    
    private fun findCategoryByUserAndId(user: User, categoryId: UUID): Category {
        return categoryRepository.findByUserAndId(user, categoryId)
            ?: throw CategoryNotFoundException("カテゴリが見つかりません")
    }
    
    private fun toResponseDto(category: Category): CategoryResponseDto {
        return CategoryResponseDto(
            id = category.id!!,
            name = category.name,
            type = category.type,
            icon = category.icon,
            color = category.color,
            isDefault = category.isDefault,
            createdAt = category.createdAt,
            updatedAt = category.updatedAt
        )
    }
}