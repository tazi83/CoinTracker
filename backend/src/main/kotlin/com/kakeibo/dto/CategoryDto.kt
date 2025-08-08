package com.kakeibo.dto

import com.kakeibo.entity.TransactionType
import jakarta.validation.constraints.NotBlank
import jakarta.validation.constraints.NotNull
import jakarta.validation.constraints.Pattern
import jakarta.validation.constraints.Size
import java.time.LocalDateTime
import java.util.UUID

data class CategoryCreateDto(
    @field:NotBlank(message = "カテゴリ名は必須です")
    @field:Size(max = 50, message = "カテゴリ名は50文字以内で入力してください")
    val name: String,
    
    @field:NotNull(message = "カテゴリタイプは必須です")
    val type: TransactionType,
    
    @field:Size(max = 50, message = "アイコン名は50文字以内で入力してください")
    val icon: String? = null,
    
    @field:Pattern(regexp = "^#[0-9A-Fa-f]{6}$", message = "カラーコードは#XXXXXXの形式で入力してください")
    val color: String? = null
)

data class CategoryUpdateDto(
    val name: String? = null,
    val icon: String? = null,
    val color: String? = null
)

data class CategoryResponseDto(
    val id: UUID,
    val name: String,
    val type: TransactionType,
    val icon: String?,
    val color: String?,
    val isDefault: Boolean,
    val createdAt: LocalDateTime,
    val updatedAt: LocalDateTime
)

data class CategorySimpleDto(
    val id: UUID,
    val name: String,
    val type: TransactionType,
    val icon: String?,
    val color: String?
)