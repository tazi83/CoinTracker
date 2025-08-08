package com.kakeibo.dto

import com.kakeibo.entity.TransactionType
import jakarta.validation.constraints.DecimalMin
import jakarta.validation.constraints.NotNull
import jakarta.validation.constraints.Size
import java.math.BigDecimal
import java.time.LocalDate
import java.time.LocalDateTime
import java.util.UUID

data class TransactionCreateDto(
    @field:NotNull(message = "金額は必須です")
    @field:DecimalMin(value = "0.01", message = "金額は0より大きい必要があります")
    val amount: BigDecimal,
    
    @field:NotNull(message = "取引タイプは必須です")
    val type: TransactionType,
    
    @field:NotNull(message = "カテゴリIDは必須です")
    val categoryId: UUID,
    
    @field:Size(max = 500, message = "説明は500文字以内で入力してください")
    val description: String? = null,
    
    @field:NotNull(message = "取引日は必須です")
    val transactionDate: LocalDate
)

data class TransactionUpdateDto(
    val amount: BigDecimal? = null,
    val categoryId: UUID? = null,
    val description: String? = null,
    val transactionDate: LocalDate? = null
)

data class TransactionResponseDto(
    val id: UUID,
    val amount: BigDecimal,
    val type: TransactionType,
    val category: CategorySimpleDto,
    val description: String?,
    val transactionDate: LocalDate,
    val createdAt: LocalDateTime,
    val updatedAt: LocalDateTime
)

data class TransactionPageDto(
    val transactions: List<TransactionResponseDto>,
    val totalPages: Int,
    val currentPage: Int,
    val totalElements: Long
)