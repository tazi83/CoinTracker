package com.kakeibo.service

import com.kakeibo.dto.UserRegistrationDto
import com.kakeibo.dto.UserResponseDto
import com.kakeibo.entity.User
import com.kakeibo.exception.DuplicateEmailException
import com.kakeibo.exception.UserNotFoundException
import com.kakeibo.repository.UserRepository
import org.springframework.security.crypto.password.PasswordEncoder
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import java.util.UUID

@Service
@Transactional
class UserService(
    private val userRepository: UserRepository,
    private val passwordEncoder: PasswordEncoder,
    private val categoryService: CategoryService
) {
    
    fun createUser(registrationDto: UserRegistrationDto): UserResponseDto {
        if (userRepository.existsByEmail(registrationDto.email)) {
            throw DuplicateEmailException("このメールアドレスは既に登録されています")
        }
        
        val user = User(
            email = registrationDto.email,
            passwordHash = passwordEncoder.encode(registrationDto.password),
            name = registrationDto.name
        )
        
        val savedUser = userRepository.save(user)
        
        // デフォルトカテゴリを作成
        categoryService.createDefaultCategories(savedUser)
        
        return toResponseDto(savedUser)
    }
    
    fun findByEmail(email: String): User {
        return userRepository.findByEmail(email)
            ?: throw UserNotFoundException("ユーザーが見つかりません")
    }
    
    fun findById(id: UUID): UserResponseDto {
        val user = userRepository.findById(id)
            .orElseThrow { UserNotFoundException("ユーザーが見つかりません") }
        return toResponseDto(user)
    }
    
    fun updateUser(id: UUID, name: String): UserResponseDto {
        val user = userRepository.findById(id)
            .orElseThrow { UserNotFoundException("ユーザーが見つかりません") }
        
        val updatedUser = user.copy(name = name)
        val savedUser = userRepository.save(updatedUser)
        return toResponseDto(savedUser)
    }
    
    private fun toResponseDto(user: User): UserResponseDto {
        return UserResponseDto(
            id = user.id!!,
            email = user.email,
            name = user.name,
            createdAt = user.createdAt
        )
    }
}