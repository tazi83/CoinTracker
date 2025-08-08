package com.kakeibo.entity

import jakarta.persistence.*
import java.time.LocalDateTime
import java.util.UUID

@Entity
@Table(name = "categories")
data class Category(
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    val id: UUID? = null,
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    val user: User,
    
    @Column(nullable = false, length = 50)
    val name: String,
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 10)
    val type: TransactionType,
    
    @Column(length = 50)
    val icon: String? = null,
    
    @Column(length = 7)
    val color: String? = null,
    
    @Column(name = "is_default", nullable = false)
    val isDefault: Boolean = false,
    
    @Column(name = "created_at", nullable = false)
    val createdAt: LocalDateTime = LocalDateTime.now(),
    
    @Column(name = "updated_at", nullable = false)
    val updatedAt: LocalDateTime = LocalDateTime.now(),
    
    @OneToMany(mappedBy = "category", fetch = FetchType.LAZY)
    val transactions: List<Transaction> = mutableListOf()
)

enum class TransactionType {
    income,
    expense
}