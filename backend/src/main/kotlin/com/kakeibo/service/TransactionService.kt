package com.kakeibo.service

import com.kakeibo.dto.*
import com.kakeibo.entity.Transaction
import com.kakeibo.entity.User
import com.kakeibo.exception.CategoryNotFoundException
import com.kakeibo.exception.TransactionNotFoundException
import com.kakeibo.repository.CategoryRepository
import com.kakeibo.repository.TransactionRepository
import org.springframework.data.domain.PageRequest
import org.springframework.data.domain.Sort
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import java.time.LocalDate
import java.util.UUID

@Service
@Transactional
class TransactionService(
    private val transactionRepository: TransactionRepository,
    private val categoryRepository: CategoryRepository
) {
    
    fun createTransaction(user: User, createDto: TransactionCreateDto): TransactionResponseDto {
        val category = categoryRepository.findByUserAndId(user, createDto.categoryId)
            ?: throw CategoryNotFoundException("カテゴリが見つかりません")
        
        // カテゴリのタイプと取引タイプが一致しているか確認
        if (category.type != createDto.type) {
            throw IllegalArgumentException("カテゴリタイプと取引タイプが一致しません")
        }
        
        val transaction = Transaction(
            user = user,
            category = category,
            amount = createDto.amount,
            type = createDto.type,
            description = createDto.description,
            transactionDate = createDto.transactionDate
        )
        
        val savedTransaction = transactionRepository.save(transaction)
        return toResponseDto(savedTransaction)
    }
    
    fun getTransactions(user: User, page: Int, size: Int): TransactionPageDto {
        val pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "transactionDate"))
        val transactionPage = transactionRepository.findByUserOrderByTransactionDateDesc(user, pageable)
        
        return TransactionPageDto(
            transactions = transactionPage.content.map { toResponseDto(it) },
            totalPages = transactionPage.totalPages,
            currentPage = transactionPage.number,
            totalElements = transactionPage.totalElements
        )
    }
    
    fun getTransactionsByMonth(user: User, year: Int, month: Int): List<TransactionResponseDto> {
        val transactions = transactionRepository.findByUserAndYearAndMonth(user, year, month)
        return transactions.map { toResponseDto(it) }
    }
    
    fun getTransactionsByDateRange(
        user: User, 
        startDate: LocalDate, 
        endDate: LocalDate
    ): List<TransactionResponseDto> {
        val transactions = transactionRepository.findByUserAndTransactionDateBetweenOrderByTransactionDateDesc(
            user, startDate, endDate
        )
        return transactions.map { toResponseDto(it) }
    }
    
    fun getTransaction(user: User, transactionId: UUID): TransactionResponseDto {
        val transaction = findTransactionByUserAndId(user, transactionId)
        return toResponseDto(transaction)
    }
    
    fun updateTransaction(
        user: User, 
        transactionId: UUID, 
        updateDto: TransactionUpdateDto
    ): TransactionResponseDto {
        val transaction = findTransactionByUserAndId(user, transactionId)
        
        val category = updateDto.categoryId?.let { categoryId ->
            categoryRepository.findByUserAndId(user, categoryId)
                ?: throw CategoryNotFoundException("カテゴリが見つかりません")
        } ?: transaction.category
        
        // カテゴリのタイプと取引タイプが一致しているか確認
        if (category.type != transaction.type) {
            throw IllegalArgumentException("カテゴリタイプと取引タイプが一致しません")
        }
        
        val updatedTransaction = transaction.copy(
            amount = updateDto.amount ?: transaction.amount,
            category = category,
            description = updateDto.description ?: transaction.description,
            transactionDate = updateDto.transactionDate ?: transaction.transactionDate
        )
        
        val savedTransaction = transactionRepository.save(updatedTransaction)
        return toResponseDto(savedTransaction)
    }
    
    fun deleteTransaction(user: User, transactionId: UUID) {
        val transaction = findTransactionByUserAndId(user, transactionId)
        transactionRepository.delete(transaction)
    }
    
    private fun findTransactionByUserAndId(user: User, transactionId: UUID): Transaction {
        return transactionRepository.findByUserAndId(user, transactionId)
            ?: throw TransactionNotFoundException("取引が見つかりません")
    }
    
    private fun toResponseDto(transaction: Transaction): TransactionResponseDto {
        return TransactionResponseDto(
            id = transaction.id!!,
            amount = transaction.amount,
            type = transaction.type,
            category = CategorySimpleDto(
                id = transaction.category.id!!,
                name = transaction.category.name,
                type = transaction.category.type,
                icon = transaction.category.icon,
                color = transaction.category.color
            ),
            description = transaction.description,
            transactionDate = transaction.transactionDate,
            createdAt = transaction.createdAt,
            updatedAt = transaction.updatedAt
        )
    }
}