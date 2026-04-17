package ctu.edu.blogAPI.config;

import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.info.Contact;
import io.swagger.v3.oas.annotations.info.Info;
import io.swagger.v3.oas.annotations.servers.Server;
import org.springframework.context.annotation.Configuration;

@Configuration
@OpenAPIDefinition(
        info = @Info(
                title = "Soul spaces",
                version = "pre-v1",
                description = "This is the API documentation for Soul spaces project.",
                contact = @Contact(
                        name = "",
                        email = ""
                )
        ),
        servers = {
                @Server(url = "http://localhost:8080", description = "Test"),
        }
)
public class OpenApiConfig {

}
