# Multi-Tenant Sales Dashboard

A comprehensive Multi-Tenant Sales Dashboard built with Next.js 14+, TypeScript, and Tailwind CSS. Features role-based access control, tenant switching, and a scalable architecture.

## 🚀 Features

- **Multi-Tenancy**: Support for multiple organizations (Organization A & B) with complete data isolation
- **Role-Based Access Control**: Admin and Agent roles with different permissions
- **Tenant Switching**: Seamlessly switch between organizations
- **Mock Authentication**: No backend required - tenant and role selection at login
- **Leads Management**: View and manage leads with status filtering
- **Call Logs**: Track call history with detailed information
- **Settings**: Admin-only configuration panel
- **Responsive Design**: Clean, functional UI with Tailwind CSS

## 📁 Folder Structure

```
sales-dashboard/
├── src/
│   ├── app/                           # Next.js App Router
│   │   ├── layout.tsx                 # Root layout
│   │   ├── page.tsx                   # Login page
│   │   ├── globals.css                # Global styles
│   │   └── (dashboard)/               # Dashboard route group
│   │       ├── layout.tsx             # Dashboard layout with auth
│   │       ├── leads/                 # Leads module
│   │       ├── call-logs/             # Call logs module
│   │       └── settings/              # Settings (Admin only)
│   ├── components/
│   │   ├── ui/                        # Reusable UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Badge.tsx
│   │   │   └── Select.tsx
│   │   └── layout/                    # Layout components
│   │       ├── Header.tsx
│   │       └── Sidebar.tsx
│   ├── store/
│   │   └── authStore.ts               # Zustand auth store
│   ├── data/
│   │   ├── mockLeads.ts               # Mock leads data
│   │   └── mockCallLogs.ts            # Mock call logs data
│   ├── utils/
│   │   └── permissions.ts             # Permission utilities
│   └── types/
│       └── index.ts                   # TypeScript type definitions
```

## 🏗️ Multi-Tenant Architecture

### Tenant Isolation

Each tenant (Organization A and Organization B) has completely separate data:

```typescript
// Data is fetched based on current tenant
const leads = getLeadsByTenant(user.tenantId);
const callLogs = getCallLogsByTenant(user.tenantId);
```

### Tenant Switching

Users can switch between tenants dynamically:

- **Header Component**: Provides a tenant switcher dropdown
- **Global State**: Zustand store updates the current tenant
- **Automatic Re-render**: All components automatically show new tenant's data
- **Persistence**: Current tenant is saved to `localStorage`

### Implementation Details

**Store (`authStore.ts`)**:
```typescript
switchTenant: (tenantId: TenantId) => {
  set((state) => {
    if (!state.user) return state;
    return {
      user: {
        ...state.user,
        tenantId,
      },
    };
  });
}
```

**Components**:
```typescript
// Components use useMemo to reactively fetch tenant-specific data
const leads = useMemo(() => {
  if (!user) return [];
  return getLeadsByTenant(user.tenantId);
}, [user?.tenantId]);
```

## 🔐 Role-Based Access Control

### Roles

1. **Admin**
   - Full access to all features
   - Can edit lead statuses
   - Can access Settings page
   
2. **Agent**
   - Read-only access
   - Cannot edit lead statuses
   - Settings page hidden from navigation and redirects if accessed

### Implementation

**Permission Utilities (`utils/permissions.ts`)**:
```typescript
export function canEditLeads(role: Role): boolean {
  return role === 'admin';
}

export function canAccessSettings(role: Role): boolean {
  return role === 'admin';
}
```

**UI Rendering**:
```typescript
// Conditional rendering based on role
{canEdit ? (
  <Select /* Admin sees dropdown */ />
) : (
  <p>Read-only</p> /* Agent sees read-only text */
)}
```

**Route Protection**:
```typescript
// Settings page automatically redirects Agents
useEffect(() => {
  if (user && !canAccessSettings(user.role)) {
    router.push('/leads');
  }
}, [user, router]);
```

## 🔧 State Management

Using **Zustand** for lightweight global state:

### Why Zustand over Context API?

1. **Performance**: Avoids unnecessary re-renders
2. **Simplicity**: Less boilerplate than Context API
3. **Persistence**: Built-in localStorage middleware
4. **DevTools**: Easy debugging

### Store Structure

```typescript
interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (tenantId: TenantId, role: Role) => void;
  logout: () => void;
  switchTenant: (tenantId: TenantId) => void;
}
```

**Usage in Components**:
```typescript
const { user, switchTenant } = useAuthStore();
```

## ⚡ Optimization Strategy

### 1. **Lazy Loading & Code Splitting**

- **Next.js App Router**: Automatic code splitting per route
- **Dynamic Imports**: Heavy components can be lazy-loaded
- **Route Groups**: `(dashboard)` group keeps auth logic separate

```typescript
// Example: Lazy load heavy components if needed
const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <p>Loading...</p>,
  ssr: false,
});
```

### 2. **State Management Optimization**

- **Zustand**: Minimal re-renders with selector pattern
- **useMemo**: Cache filtered/sorted data

```typescript
// Filtered leads are memoized to avoid recalculation
const filteredLeads = useMemo(() => {
  if (statusFilter === 'all') return leads;
  return leads.filter(lead => lead.status === statusFilter);
}, [leads, statusFilter]);
```

### 3. **React Best Practices**

- **Server Components by Default**: Only client components where needed
- **Proper Key Usage**: Stable keys for list rendering
- **Controlled Components**: Predictable state management

### 4. **Performance Considerations**

- **localStorage Persistence**: Session survives page refresh
- **Minimal Dependencies**: Only Zustand added to base Next.js
- **CSS-in-JS Avoided**: Using Tailwind for better performance
- **No Prop Drilling**: Global state prevents deep prop passing

## 🎨 Component Architecture

### UI Components (`components/ui/`)

Reusable, generic components:

- **Button**: Multiple variants (primary, secondary, danger, ghost)
- **Card**: Container for content sections
- **Badge**: Status indicators with color variants
- **Select**: Dropdown with label and error support

### Layout Components (`components/layout/`)

- **Header**: Tenant info, role badge, tenant switcher, logout
- **Sidebar**: Navigation with active route highlighting

### Module Pages

- **Leads Page**: Filtering, role-based editing, empty states
- **Call Logs Page**: Sorted logs, formatted duration/date
- **Settings Page**: Admin-only access with redirect

## 🚦 Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Navigate to project directory
cd sales-dashboard

# Install dependencies (already done)
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Login

1. Select an organization (Organization A or B)
2. Select a role (Admin or Agent)
3. Click **Login**

### Testing Multi-Tenancy

1. Login as **Admin** for **Organization A**
2. View leads and call logs
3. Use the tenant switcher in the header to switch to **Organization B**
4. Notice all data updates automatically

### Testing Role-Based Access

1. Login as **Agent**
2. Notice Settings is hidden from sidebar
3. Try to edit a lead status - you'll see read-only view
4. Logout and login as **Admin**
5. Notice Settings appears and you can edit lead statuses

## 📦 Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Icons**: Inline SVG (Heroicons style)

## 🔍 Key Files

| File | Purpose |
|------|---------|
| `src/store/authStore.ts` | Global auth state with Zustand |
| `src/data/mockLeads.ts` | Mock leads for both tenants |
| `src/data/mockCallLogs.ts` | Mock call logs for both tenants |
| `src/utils/permissions.ts` | Role permission checks |
| `src/types/index.ts` | TypeScript type definitions |
| `src/app/(dashboard)/layout.tsx` | Auth-protected dashboard layout |

## 📝 Future Enhancements

- **Real Backend Integration**: Replace mock data with API calls
- **Advanced Filtering**: Date ranges, multi-select filters
- **Export Functionality**: Export leads and call logs to CSV
- **User Management**: Add/edit/delete users (Admin only)
- **Dark Mode**: Theme switching
- **Notifications**: Real-time alerts
- **Analytics Dashboard**: Charts and metrics

## 📄 License

This is a demo project for educational purposes.

---

**Built with ❤️ using Next.js and TypeScript**
#   M u l t i - T e n a n t - S a l e s - D a s h b o a r d  
 