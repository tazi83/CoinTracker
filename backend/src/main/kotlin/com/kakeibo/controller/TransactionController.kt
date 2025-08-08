package com.kakeibo.controller

import com.kakeibo.dto.*
import com.kakeibo.security.JwtService
import com.kakeibo.service.TransactionService
import com.kakeibo.service.UserService
import jakarta.validation.Valid
import org.springframework.format.annotation.DateTimeFormat
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*
import java.time.LocalDate
import java.util.UUID

@RestController
@RequestMapping("/api/transactions")
class TransactionController(
    private val transactionService: TransactionService,
    private val userService: UserService,
    private val jwtService: JwtService
) {
    
    @GetMapping
    fun getTransactions(
        @RequestHeader("Authorization") authHeader: String,
        @RequestParam(defaultValue = "0") page: Int,
        @RequestParam(defaultValue = "20") size: Int,
        @RequestParam(required = false) year: Int?,
        @RequestParam(required = false) month: Int?,
        @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) startDate: LocalDate?,
        @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) endDate: LocalDate?
    ): ResponseEntity<Any> {
        val user = getUserFromToken(authHeader)
        
        return when {
            year != null && month != null -> {
                val transactions = transactionService.getTransactionsByMonth(user, year, month)
                ResponseEntity.ok(transactions)
            }
            startDate != null && endDate != null -> {
                val transactions = transactionService.getTransactionsByDateRange(user, startDate, endDate)
                ResponseEntity.ok(transactions)
            }
            else -> {
                val transactionPage = transactionService.getTransactions(user, page, size)
                ResponseEntity.ok(transactionPage)
            }
        }
    }
    
    @GetMapping("/{id}")
    fun getTransaction(
        @RequestHeader("Authorization") authHeader: String,
        @PathVariable id: UUID
    ): ResponseEntity<TransactionResponseDto> {
        val user = getUserFromToken(authHeader)
        val transaction = transactionService.getTransaction(user, id)
        return ResponseEntity.ok(transaction)
    }
    
    @PostMapping
    fun createTransaction(
        @RequestHeader("Authorization") authHeader: String,
        @Valid @RequestBody createDto: TransactionCreateDto
    ): ResponseEntity<TransactionResponseDto> {
        val user = getUserFromToken(authHeader)
        val transaction = transactionService.createTransaction(user, createDto)
        return ResponseEntity.status(HttpStatus.CREATED).body(transaction)
    }
    
    @PutMapping("/{id}")
    fun updateTransaction(
        @RequestHeader("Authorization") authHeader: String,
        @PathVariable id: UUID,
        @Valid @RequestBody updateDto: TransactionUpdateDto
    ): ResponseEntity<TransactionResponseDto> {
        val user = getUserFromToken(authHeader)
        val transaction = transactionService.updateTransaction(user, id, updateDto)
        return ResponseEntity.ok(transaction)
    }
    
    @DeleteMapping("/{id}")
    fun deleteTransaction(
        @RequestHeader("Authorization") authHeader: String,
        @PathVariable id: UUID
    ): ResponseEntity<Void> {
        val user = getUserFromToken(authHeader)
        transactionService.deleteTransaction(user, id)
        return ResponseEntity.noContent().build()
    }
    
    private fun getUserFromToken(authHeader: String): com.kakeibo.entity.User {
        val token = authHeader.substring(7)
        val email = jwtService.extractUsername(token)
        return userService.findByEmail(email)
    }
}