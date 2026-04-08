# LMS Development Instructions & Common Features

## 📋 Table of Contents
1. [Development Environment Setup](#development-environment-setup)
2. [Common Development Prompts](#common-development-prompts)
3. [Feature Implementation Patterns](#feature-implementation-patterns)
4. [API Development Guidelines](#api-development-guidelines)
5. [Frontend Component Guidelines](#frontend-component-guidelines)
6. [Database Best Practices](#database-best-practices)
7. [Testing Instructions](#testing-instructions)
8. [Deployment Checklist](#deployment-checklist)

---

## 🛠️ Development Environment Setup

### Prerequisites
- Node.js 18+ and npm
- MySQL 8.0+
- Angular CLI 17+
- Git

### Initial Setup Commands
```bash
# Clone the repository
git clone <your-repo-url>
cd final-lms1

# Backend setup
cd backend
npm install
cp .env.example .env
# Edit .env with your database credentials
node server.js

# Frontend setup (in new terminal)
cd frontend
npm install
ng serve

# Database setup
mysql -u root -p < database/schema.sql
mysql -u root -p < database/sample-data.sql
```

---

## 💡 Common Development Prompts

### Adding a New Feature
**Prompt Template:**
```
Add [feature name] to the LMS application with the following requirements:
1. Create backend API endpoints in controllers/[featureName]Controller.js
2. Define routes in routes/[featureName]Routes.js
3. Create database model in models/[FeatureName].js
4. Add Angular service in frontend/src/app/services/[featureName].service.ts
5. Create Angular component in frontend/src/app/components/[featureName]/
6. Update routing in app-routing.module.ts
7. Add appropriate authentication guards
8. Include error handling and validation
```

### Creating a New Dashboard Widget
**Prompt Template:**
```
Create a dashboard widget for [widget purpose] that:
- Fetches data from /api/[endpoint]
- Displays [data type] using Material Design cards
- Updates every [time interval]
- Shows loading state and error handling
- Implements role-based visibility for [role]
```

### Adding Authentication to New Routes
**Prompt Template:**
```
Secure the [route name] endpoint with:
- JWT token validation
- Role-based access control for [roles]
- Request validation middleware
- Error responses for unauthorized access
```

### Creating CRUD Operations
**Prompt Template:**
```
Implement full CRUD operations for [entity name]:
Backend:
- POST /api/[entity] - Create new [entity]
- GET /api/[entity] - Get all [entities]
- GET /api/[entity]/:id - Get single [entity]
- PUT /api/[entity]/:id - Update [entity]
- DELETE /api/[entity]/:id - Delete [entity]

Frontend:
- Service methods for all CRUD operations
- Component with table view and forms
- Add, Edit, Delete functionality
- Form validation
```

---

## 🎯 Feature Implementation Patterns

### 1. Authentication Flow
```javascript
// Backend: authController.js
exports.register = async (req, res) => {
  // Validate input
  // Check if user exists
  // Hash password
  // Insert user
  // Generate JWT token
  // Return user data + token
};

// Frontend: auth.service.ts
register(userData): Observable<any> {
  return this.http.post(`${API_URL}/auth/register`, userData);
}
```

### 2. Role-Based Access Control
```javascript
// Backend: authMiddleware.js
const requireRole = (roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Access denied' });
    }
    next();
  };
};

// Usage in routes
router.post('/courses', authenticate, requireRole(['admin', 'instructor']), createCourse);
```

### 3. Frontend Service Pattern
```typescript
// Service structure
export class DataService {
  private apiUrl = environment.apiUrl;
  
  constructor(private http: HttpClient) {}
  
  getAll(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/endpoint`);
  }
  
  getById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/endpoint/${id}`);
  }
  
  create(data: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/endpoint`, data);
  }
  
  update(id: number, data: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/endpoint/${id}`, data);
  }
  
  delete(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/endpoint/${id}`);
  }
}
```

### 4. Component Pattern
```typescript
export class FeatureComponent implements OnInit {
  items: any[] = [];
  loading = false;
  error = '';
  
  constructor(private service: DataService) {}
  
  ngOnInit() {
    this.loadData();
  }
  
  loadData() {
    this.loading = true;
    this.service.getAll().subscribe({
      next: (data) => {
        this.items = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = err.message;
        this.loading = false;
      }
    });
  }
}
```

---

## 🔌 API Development Guidelines

### 1. Controller Structure
```javascript
// controllers/exampleController.js
const Model = require('../models/Model');

// Get all items
exports.getAll = async (req, res) => {
  try {
    const items = await Model.findAll();
    res.json(items);
  } catch (error) {
    console.error('Error fetching items:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get single item
exports.getById = async (req, res) => {
  try {
    const item = await Model.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }
    res.json(item);
  } catch (error) {
    console.error('Error fetching item:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Create item
exports.create = async (req, res) => {
  try {
    const newItem = await Model.create(req.body);
    res.status(201).json(newItem);
  } catch (error) {
    console.error('Error creating item:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update item
exports.update = async (req, res) => {
  try {
    const updated = await Model.update(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ message: 'Item not found' });
    }
    res.json({ message: 'Item updated successfully' });
  } catch (error) {
    console.error('Error updating item:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete item
exports.delete = async (req, res) => {
  try {
    const deleted = await Model.delete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Item not found' });
    }
    res.json({ message: 'Item deleted successfully' });
  } catch (error) {
    console.error('Error deleting item:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
```

### 2. Response Format Standards
```javascript
// Success Response
{
  "success": true,
  "data": { /* response data */ },
  "message": "Operation successful"
}

// Error Response
{
  "success": false,
  "error": "Error message",
  "details": { /* error details */ }
}

// Paginated Response
{
  "success": true,
  "data": [],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "totalPages": 10
  }
}
```

---

## 🎨 Frontend Component Guidelines

### 1. Material Design Components
```html
<!-- Table with Actions -->
<mat-table [dataSource]="dataSource">
  <ng-container matColumnDef="name">
    <mat-header-cell *matHeaderCellDef>Name</mat-header-cell>
    <mat-cell *matCellDef="let row">{{row.name}}</mat-cell>
  </ng-container>
  
  <ng-container matColumnDef="actions">
    <mat-header-cell *matHeaderCellDef>Actions</mat-header-cell>
    <mat-cell *matCellDef="let row">
      <button mat-icon-button (click)="edit(row)">
        <mat-icon>edit</mat-icon>
      </button>
      <button mat-icon-button (click)="delete(row)">
        <mat-icon>delete</mat-icon>
      </button>
    </mat-cell>
  </ng-container>
  
  <mat-header-row *matHeaderRowDef="displayedColumns"></mat-header-row>
  <mat-row *matRowDef="let row; columns: displayedColumns;"></mat-row>
</mat-table>
```

### 2. Form Validation
```typescript
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

export class FormComponent {
  form: FormGroup;
  
  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      role: ['', Validators.required]
    });
  }
  
  onSubmit() {
    if (this.form.valid) {
      // Submit form
    } else {
      // Mark all as touched to show errors
      Object.keys(this.form.controls).forEach(key => {
        this.form.get(key)?.markAsTouched();
      });
    }
  }
}
```

---

## 🗄️ Database Best Practices

### 1. Model Structure
```javascript
// models/Example.js
const db = require('../config/database');

class Example {
  static async findAll() {
    const [rows] = await db.query('SELECT * FROM examples');
    return rows;
  }
  
  static async findById(id) {
    const [rows] = await db.query('SELECT * FROM examples WHERE id = ?', [id]);
    return rows[0];
  }
  
  static async create(data) {
    const [result] = await db.query('INSERT INTO examples SET ?', [data]);
    return { id: result.insertId, ...data };
  }
  
  static async update(id, data) {
    const [result] = await db.query('UPDATE examples SET ? WHERE id = ?', [data, id]);
    return result.affectedRows > 0;
  }
  
  static async delete(id) {
    const [result] = await db.query('DELETE FROM examples WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
}

module.exports = Example;
```

### 2. Migration Pattern
```sql
-- Add new column
ALTER TABLE table_name 
ADD COLUMN new_column VARCHAR(255) AFTER existing_column;

-- Add index
CREATE INDEX idx_column_name ON table_name(column_name);

-- Add foreign key
ALTER TABLE child_table
ADD CONSTRAINT fk_name
FOREIGN KEY (parent_id) REFERENCES parent_table(id)
ON DELETE CASCADE;
```

---

## 🧪 Testing Instructions

### Backend Testing
```javascript
// Example test structure
describe('User Controller', () => {
  it('should get all users', async () => {
    const res = await request(app).get('/api/users');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
  
  it('should create a new user', async () => {
    const newUser = { name: 'Test', email: 'test@test.com' };
    const res = await request(app).post('/api/users').send(newUser);
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('id');
  });
});
```

### Frontend Testing
```typescript
// Component test
describe('Component', () => {
  let component: Component;
  let fixture: ComponentFixture<Component>;
  
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Component ],
      imports: [ HttpClientTestingModule ]
    }).compileComponents();
    
    fixture = TestBed.createComponent(Component);
    component = fixture.componentInstance;
  });
  
  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
```

---

## 🚀 Deployment Checklist

### Pre-Deployment
- [ ] Update environment.prod.ts with production API URL
- [ ] Set NODE_ENV=production in backend .env
- [ ] Run `npm audit fix` for security vulnerabilities
- [ ] Test all features in production mode
- [ ] Backup database
- [ ] Update README with deployment instructions

### Deployment Steps
```bash
# Frontend build
cd frontend
ng build --configuration production

# Backend preparation
cd backend
npm install --production

# Database migration
mysql -u root -p production_db < database/schema.sql

# Start services
pm2 start server.js --name lms-backend
```

### Post-Deployment
- [ ] Test all user flows (login, signup, CRUD operations)
- [ ] Verify API endpoints
- [ ] Check database connections
- [ ] Monitor error logs
- [ ] Set up SSL certificate
- [ ] Configure CORS for production domain

---

## 📝 Development Workflow

### Daily Development Process
1. Pull latest changes: `git pull origin main`
2. Create feature branch: `git checkout -b feature/feature-name`
3. Make changes and test locally
4. Commit with descriptive messages: `git commit -m "Add: feature description"`
5. Push to remote: `git push origin feature/feature-name`
6. Create pull request for review

### Code Review Checklist
- [ ] Code follows project patterns
- [ ] Error handling implemented
- [ ] Validation added for inputs
- [ ] Authentication/authorization checked
- [ ] No console.logs in production code
- [ ] Comments added for complex logic
- [ ] No hardcoded values (use environment variables)

---

## 🎯 Quick Reference

### Common Git Commands
```bash
git status                          # Check status
git add .                          # Stage all changes
git commit -m "message"            # Commit changes
git push origin branch-name        # Push to remote
git pull origin main               # Pull latest changes
git branch -a                      # List all branches
git checkout -b new-branch         # Create new branch
```

### npm Commands
```bash
npm install                        # Install dependencies
npm start                         # Start development server
npm run build                     # Build for production
npm test                          # Run tests
npm audit                         # Check vulnerabilities
npm audit fix                     # Fix vulnerabilities
```

### MySQL Quick Commands
```bash
mysql -u root -p                  # Login to MySQL
SHOW DATABASES;                   # List databases
USE lms_db;                       # Select database
SHOW TABLES;                      # List tables
DESCRIBE table_name;              # Show table structure
SELECT * FROM table_name;         # Query table
```

---

## 📚 Additional Resources

- [Angular Documentation](https://angular.io/docs)
- [Express.js Guide](https://expressjs.com/en/guide/routing.html)
- [MySQL Documentation](https://dev.mysql.com/doc/)
- [Material Design](https://material.angular.io/)
- [JWT Authentication](https://jwt.io/introduction)

---

**Last Updated:** April 2026  
**Version:** 1.0.0
