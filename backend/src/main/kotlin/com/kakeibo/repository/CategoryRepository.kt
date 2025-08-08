package com.kakeibo.repository

import com.kakeibo.entity.Category
import com.kakeibo.entity.TransactionType
import com.kakeibo.entity.User
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.stereotype.Repository
import java.util.UUID

@Repository
interface CategoryRepository : JpaRepository<Category, UUID> {
    fun findByUserAndType(user: User, type: TransactionType): List<Category>
    fun findByUser(user: User): List<Category>
    fun findByUserAndId(user: User, id: UUID): Category?
}