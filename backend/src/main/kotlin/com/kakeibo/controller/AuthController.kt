package com.kakeibo.controller

import com.kakeibo.dto.*
import com.kakeibo.security.JwtService
import com.kakeibo.service.AuthService
import com.kakeibo.service.UserService
import jakarta.validation.Valid
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*

@RestController
@RequestMapping("/api/auth")
class AuthController(
    private val authService: AuthService,
    private val userService: UserService,
    private val jwtService: JwtService
) {
    
    @PostMapping("/register")
    fun register(@Valid @RequestBody registrationDto: UserRegistrationDto): ResponseEntity<AuthResponseDto> {
        val authResponse = authService.register(registrationDto)
        return ResponseEntity.status(HttpStatus.CREATED).body(authResponse)
    }
    
    @PostMapping("/login")
    fun login(@Valid @RequestBody loginDto: UserLoginDto): ResponseEntity<AuthResponseDto> {
        val authResponse = authService.authenticate(loginDto)
        return ResponseEntity.ok(authResponse)
    }
    
    @GetMapping("/me")
    fun getCurrentUser(@RequestHeader("Authorization") authHeader: String): ResponseEntity<UserResponseDto> {
        val token = authHeader.substring(7)
        val email = jwtService.extractUsername(token)
        val user = userService.findByEmail(email)
        val userResponse = UserResponseDto(
            id = user.id!!,
            email = user.email,
            name = user.name,
            createdAt = user.createdAt
        )
        return ResponseEntity.ok(userResponse)
    }
}