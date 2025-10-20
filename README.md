# Angular Demo App

A comprehensive demonstration of Angular 20+ features showcasing both modern and traditional patterns. This application serves as an educational resource for understanding Angular's evolution and current capabilities.

## 🚀 Features

This demo application includes four main sections, each highlighting different Angular capabilities:

### 🏠 Home Page

- **Welcome and Overview**: Introduction to the demo application
- **Feature Navigation**: Links to all demo sections
- **Interactive Elements**: Demonstrates basic signal usage and event handling

### 🔢 Counter Demo

- **Angular Signals**: Modern reactive state management
- **Computed Values**: Derived state that automatically updates
- **Effects**: Side effects triggered by signal changes
- **Interactive Controls**: Various ways to manipulate state

### ✅ Todo List Demo

- **New Control Flow**: `@if`, `@for`, and `@empty` syntax
- **Form Handling**: Two-way data binding with `ngModel`
- **Array Manipulation**: Filtering, sorting, and CRUD operations
- **Template Reference Variables**: Advanced template features

### 👥 Users Demo

- **HTTP Client**: API calls using `HttpClient`
- **Observables**: Reactive programming with RxJS
- **Service Injection**: Dependency injection patterns
- **Loading States**: Error handling and user feedback
- **Search Functionality**: Real-time search with debouncing

## 🛠️ Technology Stack

- **Angular 20.3.0**: Latest Angular framework
- **TypeScript 5.9.2**: Type-safe JavaScript
- **SASS**: Enhanced CSS with variables and nesting
- **RxJS**: Reactive programming library
- **JSONPlaceholder API**: Demo data source

## 🏗️ Architecture

### Modern Angular Features (Angular 14+)

- **Standalone Components**: No NgModule required
- **Signals**: Fine-grained reactivity
- **New Control Flow**: `@if`, `@for`, `@empty` syntax
- **Zoneless Change Detection**: Improved performance
- **inject() Function**: Modern dependency injection

### Traditional Angular Patterns (Angular 2-13)

- **Services**: Business logic separation
- **Observables**: Asynchronous data handling
- **Async Pipe**: Template subscription management
- **Router**: Navigation and routing
- **Dependency Injection**: Service management

## 📁 Project Structure

```
src/
├── app/
│   ├── pages/
│   │   ├── home/                 # Welcome page
│   │   ├── counter/              # Signals demo
│   │   ├── todo-list/            # Control flow demo
│   │   └── users/                # HTTP & services demo
│   ├── services/
│   │   └── user.service.ts       # HTTP service
│   ├── app.config.ts             # Application configuration
│   ├── app.routes.ts             # Route definitions
│   ├── app.ts                    # Root component
│   ├── app.html                  # Main layout
│   └── app.sass                  # Global styles
├── main.ts                       # Application bootstrap
└── index.html                    # HTML entry point
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd angular-demo-app
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm start
   # or
   ng serve
   ```

4. **Open your browser**
   Navigate to `http://localhost:4200/`

## 📚 Learning Resources

### Key Concepts Demonstrated

#### Signals (Modern Reactive State)

```typescript
// Signal creation
const count = signal(0);

// Computed signals
const doubleCount = computed(() => count() * 2);

// Signal updates
count.update((current) => current + 1);
```

#### New Control Flow

```html
<!-- Conditional rendering -->
@if (condition) {
<p>Content when true</p>
}

<!-- Iteration -->
@for (item of items; track item.id) {
<div>{{ item.name }}</div>
} @empty {
<p>No items found</p>
}
```

#### Service Injection

```typescript
// Modern injection
private readonly userService = inject(UserService);

// Observable handling
users$ = this.userService.getUsers();
```

### File Documentation

Every file in this project contains extensive comments explaining:

- **Purpose**: What the file does
- **Key Features**: Angular concepts demonstrated
- **Relationships**: How it connects to other files
- **Patterns**: Modern vs traditional approaches

## 🎯 Educational Value

This application is designed to help developers understand:

1. **Angular Evolution**: How Angular has changed from v2 to v20+
2. **Modern Patterns**: When and how to use new features
3. **Best Practices**: Proper implementation of Angular concepts
4. **Real-world Examples**: Practical applications of theoretical concepts

## 🛠️ Development Commands

```bash
# Start development server
npm start

# Build for production
npm run build

# Run unit tests
npm test

# Lint code
ng lint

# Generate new component
ng generate component component-name
```

## 📖 Additional Resources

- [Angular Documentation](https://angular.dev)
- [Angular CLI Reference](https://angular.dev/tools/cli)
- [RxJS Documentation](https://rxjs.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)

## 🤝 Contributing

This is an educational project. Feel free to:

- Fork the repository
- Add new demo features
- Improve documentation
- Fix bugs or issues

## 📄 License

This project is for educational purposes. Feel free to use and modify as needed.

---

**Built with ❤️ using Angular 20.3.0**
