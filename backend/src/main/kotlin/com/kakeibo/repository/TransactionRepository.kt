package com.kakeibo.repository

import com.kakeibo.entity.Transaction
import com.kakeibo.entity.User
import org.springframework.data.domain.Page
import org.springframework.data.domain.Pageable
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.data.jpa.repository.Query
import org.springframework.stereotype.Repository
import java.time.LocalDate
import java.util.UUID

@Repository
interface TransactionRepository : JpaRepository<Transaction, UUID> {
    fun findByUserOrderByTransactionDateDesc(user: User, pageable: Pageable): Page<Transaction>
    
    fun findByUserAndTransactionDateBetweenOrderByTransactionDateDesc(
        user: User,
        startDate: LocalDate,
        endDate: LocalDate
    ): List<Transaction>
    
    fun findByUserAndId(user: User, id: UUID): Transaction?
    
    @Query("""
        SELECT t FROM Transaction t 
        WHERE t.user = :user 
        AND YEAR(t.transactionDate) = :year 
        AND MONTH(t.transactionDate) = :month 
        ORDER BY t.transactionDate DESC
    """)
    fun findByUserAndYearAndMonth(user: User, year: Int, month: Int): List<Transaction>
}