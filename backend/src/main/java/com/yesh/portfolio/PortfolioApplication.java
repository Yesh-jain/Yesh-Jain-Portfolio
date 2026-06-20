package com.yesh.portfolio;

import com.yesh.portfolio.model.Project;
import com.yesh.portfolio.repository.ProjectRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import java.util.List;

@SpringBootApplication
public class PortfolioApplication {

    public static void main(String[] args) {
        SpringApplication.run(PortfolioApplication.class, args);
    }

    @Bean
    public CommandLineRunner demo(ProjectRepository projectRepository) {
        return (args) -> {
            // Seed database if empty
            if (projectRepository.count() == 0) {
                // Project 1
                Project citySync = Project.builder()
                        .title("CitySync")
                        .period("Sept 2023 – Oct 2024")
                        .role("Full Stack Developer")
                        .stack(List.of("Java", "MySQL", "Spring Boot", "Spring Security", "Spring JPA"))
                        .highlights(List.of(
                                "Role-based discussion forum leading to better departmental alignment",
                                "Intelligent project overlap detection modules to optimize scheduling",
                                "Spring Security multi-tier authentication for 100+ active administrative users",
                                "Built 5 core functional modules: authorization, scheduling, task & resource management",
                                "Deployed on Linux with 15+ comprehensive real-world load testing scenarios"
                        ))
                        .metrics(List.of("+30% Communication", "-45% Resource Conflicts", "60% Faster Onboarding"))
                        .build();

                // Project 2
                Project userDashboard = Project.builder()
                        .title("User Management Dashboard")
                        .period("Jun 2025 – Present")
                        .role("Lead Full Stack Developer Intern")
                        .stack(List.of("MongoDB", "Express.js", "React.js", "Node.js (MERN)", "REST APIs", "Git"))
                        .highlights(List.of(
                                "Dynamic CRUD dashboard integrating secure role-based administrative authentication",
                                "RESTful API configured with MongoDB Atlas supporting high concurrent traffic loads",
                                "Responsive React UI achieving cross-browser compatibility benchmarks",
                                "Utilized Agile and Git version control for continuous integration pipelines",
                                "Automated testing suites to lower backend query response latency"
                        ))
                        .metrics(List.of("+35% Admin Efficiency", "95% Cross-Browser Fit", "-40% Query Latency"))
                        .build();

                projectRepository.saveAll(List.of(citySync, userDashboard));
                System.out.println(">>> Database seeded successfully with 2 projects.");
            }
        };
    }
}
