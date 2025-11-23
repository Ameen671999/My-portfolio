import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.css'
})
export class SkillsComponent {
  skillCategories = [
    {
      name: 'AI & ML',
      skills: ['LangChain', 'RAG', 'MLOps', 'Python', 'Azure AI']
    },
    {
      name: 'Backend',
      skills: ['Spring Boot', 'Java', 'REST API', 'GraphQL', 'Flask', 'JUnit5']
    },
    {
      name: 'Frontend',
      skills: ['Angular', 'TypeScript', 'JavaScript', 'PrimeNG', 'HTML5', 'CSS3']
    },
    {
      name: 'Data & DevOps',
      skills: ['PostgreSQL', 'MySQL', 'GitLab CI/CD', 'Git', 'Maven']
    }
  ];
}
