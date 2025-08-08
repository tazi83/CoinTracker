package com.kakeibo.config

import org.springframework.boot.context.properties.ConfigurationProperties
import org.springframework.context.annotation.Bean
import org.springframework.context.annotation.Configuration
import java.util.Base64

@Configuration
@ConfigurationProperties(prefix = "jwt")
class JwtConfig {
    lateinit var secret: String
    var expiration: Long = 86400000 // 24 hours
    
    @Bean
    fun jwtSecretKey(): String {
        // JWT秘密鍵をBase64エンコード
        return Base64.getEncoder().encodeToString(secret.toByteArray())
    }
}