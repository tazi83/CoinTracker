package com.kakeibo.repository

import com.kakeibo.entity.Budget
import com.kakeibo.entity.Category
import com.kakeibo.entity.User
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.stereotype.Repository
import java.util.UUID

@Repository
interface BudgetRepository : JpaRepository<Budget, UUID> {
    fun findByUserAndYearAndMonth(user: User, year: Int, month: Int): List<Budget>
    fun findByUserAndYear(user: User, year: Int): List<Budget>
    fun findByUserAndCategoryAndYearAndMonth(user: User, category: Category, year: Int, month: Int): Budget?
    fun findByUserAndId(user: User, id: UUID): Budget?
}