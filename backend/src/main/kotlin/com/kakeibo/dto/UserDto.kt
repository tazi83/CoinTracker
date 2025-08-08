package com.kakeibo.dto

import jakarta.validation.constraints.Email
import jakarta.validation.constraints.NotBlank
import jakarta.validation.constraints.Size
import java.time.LocalDateTime
import java.util.UUID

data class UserRegistrationDto(
    @field:NotBlank(message = "メールアドレスは必須です")
    @field:Email(message = "有効なメールアドレスを入力してください")
    val email: String,
    
    @field:NotBlank(message = "パスワードは必須です")
    @field:Size(min = 8, message = "パスワードは8文字以上である必要があります")
    val password: String,
    
    @field:NotBlank(message = "名前は必須です")
    @field:Size(max = 100, message = "名前は100文字以内で入力してください")
    val name: String
)

data class UserLoginDto(
    @field:NotBlank(message = "メールアドレスは必須です")
    @field:Email(message = "有効なメールアドレスを入力してください")
    val email: String,
    
    @field:NotBlank(message = "パスワードは必須です")
    val password: String
)

data class UserResponseDto(
    val id: UUID,
    val email: String,
    val name: String,
    val createdAt: LocalDateTime
)

data class AuthResponseDto(
    val token: String,
    val user: UserResponseDto
)