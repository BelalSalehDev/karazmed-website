# Contributing to KarazMed Website

Thank you for considering contributing to the KarazMed website! 🎉

## How to Contribute

### Reporting Bugs
- Use the bug report template in Issues
- Include clear steps to reproduce
- Add screenshots if applicable

### Suggesting Features
- Use the feature request template
- Explain the use case and benefits
- Consider implementation details

### Code Contributions

1. **Fork the repository**

2. **Clone your fork**
   ```bash
   git clone https://github.com/YOUR_USERNAME/karazmed-website.git
   cd karazmed-website
   ```

3. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

4. **Make your changes**
   - Follow the existing code style
   - Test your changes locally with `npm run dev`
   - Build to ensure no errors: `npm run build`

5. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: add your feature description"
   ```

6. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

7. **Create a Pull Request**
   - Go to the original repository
   - Click "New Pull Request"
   - Select your branch
   - Fill in the PR template

## Commit Message Guidelines

Follow conventional commits:
- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `style:` Code style changes (formatting)
- `refactor:` Code refactoring
- `test:` Adding tests
- `chore:` Maintenance tasks

Example: `feat: add contact form validation`

## Code Style

- Use functional React components
- Follow Bootstrap conventions for styling
- Keep components modular and reusable
- Use meaningful variable names
- Add comments for complex logic

## Pull Request Process

1. Update README.md with details of changes if needed
2. Ensure all tests pass and build succeeds
3. Update documentation if you're changing functionality
4. Your PR will be reviewed by maintainers
5. Address any requested changes
6. Once approved, it will be merged

## Development Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Questions?

Feel free to open an issue for any questions or discussions!

## Code of Conduct

- Be respectful and inclusive
- Help others learn and grow
- Focus on constructive feedback
- Keep discussions professional

Thank you for contributing! 🙏
