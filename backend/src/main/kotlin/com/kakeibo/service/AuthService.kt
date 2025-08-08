package com.kakeibo.service

import com.kakeibo.dto.*
import com.kakeibo.exception.UnauthorizedException
import com.kakeibo.security.JwtService
import org.springframework.security.authentication.AuthenticationManager
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken
import org.springframework.security.core.AuthenticationException
import org.springframework.stereotype.Service

@Service
class AuthService(
    private val userService: UserService,
    private val authenticationManager: AuthenticationManager,
    private val jwtService: JwtService
) {
    
    fun register(registrationDto: UserRegistrationDto): AuthResponseDto {
        val userResponse = userService.createUser(registrationDto)
        val user = userService.findByEmail(registrationDto.email)
        
        val jwtToken = jwtService.generateToken(
            mapOf("userId" to user.id.toString()),
            org.springframework.security.core.userdetails.User(
                user.email,
                user.passwordHash,
                listOf()
            )
        )
        
        return AuthResponseDto(
            token = jwtToken,
            user = userResponse
        )
    }
    
    fun authenticate(loginDto: UserLoginDto): AuthResponseDto {
        try {
            authenticationManager.authenticate(
                UsernamePasswordAuthenticationToken(
                    loginDto.email,
                    loginDto.password
                )
            )
        } catch (e: AuthenticationException) {
            throw UnauthorizedException("メールアドレスまたはパスワードが正しくありません")
        }
        
        val user = userService.findByEmail(loginDto.email)
        
        val jwtToken = jwtService.generateToken(
            mapOf("userId" to user.id.toString()),
            org.springframework.security.core.userdetails.User(
                user.email,
                user.passwordHash,
                listOf()
            )
        )
        
        return AuthResponseDto(
            token = jwtToken,
            user = UserResponseDto(
                id = user.id!!,
                email = user.email,
                name = user.name,
                createdAt = user.createdAt
            )
        )
    }
}