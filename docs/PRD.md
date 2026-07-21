# Product Requirements Document (PRD)

## Project Name

**Alcohol Consumption Management and Reward System (ACMRS)**

**Theme:** Government Digital Health Platform

**Primary Colors:**

- White (`#FFFFFF`)
- Government Green (`#2E7D32`)
- Light Green (`#E8F5E9`)
- Dark Green (`#1B5E20`)

**Style:**

- Modern
- Clean
- Professional
- Government-grade
- Minimal
- Mobile-first
- Accessibility friendly

---

## Product Vision

Build a secure government-connected platform that encourages responsible alcohol consumption instead of banning alcohol.

The platform connects alcohol buyers, licensed alcohol sellers, and government authorities into one ecosystem.

Every purchase is verified, every alcohol purchase is converted into standard alcohol units, and every user receives personalized consumption limits based on government health guidelines.

The platform rewards both responsible buyers and responsible sellers while providing anonymous nationwide analytics for public health planning.

---

## Target Users

### 1. Buyer

People purchasing alcohol.

**Goals:**

- Buy alcohol legally
- Track alcohol consumption
- Stay within healthy limits
- Earn rewards

### 2. Seller

Licensed liquor stores.

**Goals:**

- Verify buyers quickly
- Sell responsibly
- Earn compliance rewards

### 3. Government

Health Department, Excise Department, Policy Makers.

**Goals:**

- Monitor alcohol consumption
- Reduce harmful drinking
- Improve policy decisions

---

## User Roles

### Buyer

**Permissions:**

- Register
- Login
- Complete Aadhaar verification
- View QR Code
- View dashboard
- View alcohol history
- Redeem rewards
- View notifications
- Edit profile

### Seller

**Permissions:**

- Login
- Scan QR Code
- Verify buyer
- Sell alcohol
- View transactions
- View rewards
- View compliance score

### Government

**Permissions:**

- Login
- Manage users
- Manage sellers
- Configure alcohol limits
- View analytics
- Manage rewards
- Generate reports

---

## Buyer App

### Splash Screen

**Display:**

- Government logo
- App logo
- App name
- Loading animation

### Onboarding

3 screens:

1. **Responsible Drinking** — Illustration, short description
2. **Government Verified Purchases** — Illustration
3. **Earn Rewards** — Illustration, "Get Started" button

### Login

**Fields:** Mobile Number, OTP

**Buttons:** Login, Register

### Registration

**Fields:** Full Name, DOB, Gender, Phone, Email, Aadhaar Number, Password, Confirm Password

**Checkbox:** Accept Terms

**Button:** Create Account

### Aadhaar Verification

- Upload Aadhaar
- OTP Verification
- Face Verification (future)

**Status:** Verified, Pending, Rejected

---

## Buyer Dashboard

**Display:**

- Large welcome card ("Hello Harini")
- Today's Alcohol Units
- Weekly Units
- Monthly Units
- Remaining Daily Limit
- Remaining Monthly Limit
- Risk Level
- Reward Points
- Health Score

**Quick Actions:** Show QR Code, Purchase History, Rewards, Health Tips, Nearby Shops

**Bottom Navigation:** Home, History, Rewards, Profile

---

## QR Code Screen

- Large QR Code
- Buyer ID
- Verification Status
- Remaining Daily Limit
- Remaining Monthly Limit
- Reward Points
- Refresh QR
- Download QR

---

## Purchase History

**List fields:** Date, Shop, Alcohol Type, Brand, Volume, Alcohol Units, Status

**Features:** Total Units, Search, Filter

---

## Rewards

**Display:**

- Current Points
- Reward Level
- Available Rewards (Coupons, Health Checkup, Insurance, Gym Membership)
- Redeem Button

---

## Notifications (Buyer)

- Purchase Approved
- Purchase Rejected
- Limit Warning
- Reward Earned
- Health Reminder
- Government Announcement

---

## Profile

- Personal Details
- Verification Status
- Health Profile
- Alcohol Statistics
- Settings
- Logout

---

## Seller App

### Seller Login

**Fields:** License Number, Password, OTP

### Seller Dashboard

**Cards:** Today's Sales, Verified Customers, Rejected Purchases, Compliance Score, Reward Points

**Buttons:** Scan QR, Transactions, Rewards, Profile

### QR Scanner

1. Open Camera
2. Scan Buyer QR
3. Loading
4. Display Buyer Information:
   - Buyer Name
   - Age
   - Verification Status
   - Remaining Daily Units
   - Remaining Monthly Units
   - Risk Level
   - Purchase Allowed

**Status indicators:**

| Color  | Meaning     |
| ------ | ----------- |
| Green  | Approved    |
| Yellow | Near Limit  |
| Red    | Rejected    |

### New Purchase

**Seller selects:**

- Alcohol Category (Beer, Wine, Whisky, Rum, Vodka, Brandy, Other)
- Brand
- Volume
- Alcohol %
- Quantity

**System automatically calculates:** Alcohol Units, Remaining Units, Status

**Actions:** Approve Purchase, Reject Purchase

### Seller Rewards

- Compliance Score
- Government Rating
- Reward Points
- Wholesale Discount Status
- Tax Incentive Status
- Achievements

### Seller Transactions

**Fields:** Date, Buyer, Alcohol, Units, Status, Amount

**Features:** Search, Filter

---

## Government Dashboard

Modern Admin Dashboard with sidebar: Dashboard, Buyers, Sellers, Purchases, Rewards, Analytics, Settings, Reports, Logout

### Dashboard Cards

- Total Buyers
- Verified Buyers
- Registered Sellers
- Today's Purchases
- Monthly Alcohol Units
- Responsible Buyers
- Compliance Score
- Revenue Statistics

### Analytics

**Charts:**

- Alcohol Consumption by Age
- Alcohol Consumption by Gender
- District Consumption
- State Consumption
- Monthly Trend
- Daily Trend
- Alcohol Type Distribution
- Heat Map
- Responsible Buyers
- Responsible Sellers
- High Risk Areas

**Export:** PDF, Excel, CSV

### Buyer Management

- Search Buyers
- Verify Buyer
- Suspend Buyer
- Update Limits
- View History

### Seller Management

- Approve Seller
- Reject Seller
- Compliance History
- Rewards

### Reward Management

- Create Rewards
- Assign Rewards
- View Redemption
- Reward Rules

### Reports

- Daily Report
- Weekly Report
- Monthly Report
- Yearly Report
- Export

---

## Alcohol Unit Calculation

**Formula:**

```
Alcohol Units = (Volume in ml × Alcohol % × 0.789) / 1000
```

**Examples:**

| Drink            | Calculation | Units |
| ---------------- | ----------- | ----- |
| 330ml Beer 5%    | —           | ~1.3  |
| 60ml Whisky 42%  | —           | ~2.0  |
| 150ml Wine 12%   | —           | ~1.4  |

System automatically calculates after every purchase.

---

## Reward Rules

### Buyer

| Condition               | Points |
| ----------------------- | ------ |
| Below monthly limit     | +100   |
| Reduce monthly drinking | +200   |
| No excessive drinking   | +300   |

### Seller

| Condition           | Points |
| ------------------- | ------ |
| 100% Verification   | +100   |
| No Violations       | +200   |
| High Compliance     | +500   |

---

## Notifications

### Buyer

- Purchase Approved
- Purchase Rejected
- Monthly Report
- Health Tips

### Seller

- Reward Earned
- Compliance Warning
- License Renewal

### Government

- Policy Alert
- Suspicious Activities

---

## Database Entities

- Buyer
- Seller
- GovernmentUser
- AlcoholProduct
- Purchase
- Reward
- RewardHistory
- Notification
- AlcoholLimit
- QRVerification
- Compliance
- Analytics
- District
- State
- AuditLog

---

## API Modules

- Authentication
- Buyer
- Seller
- Government
- QR Verification
- Alcohol Calculator
- Purchase
- Rewards
- Analytics
- Notifications
- Reports

---

## Security

- JWT Authentication
- Role-Based Access Control
- Encrypted Aadhaar Storage
- HTTPS
- OTP Login
- Audit Logs
- Data Encryption

---

## Technology Stack

| Layer                | Technology              |
| -------------------- | ----------------------- |
| Frontend             | Flutter                 |
| Backend              | Django REST Framework   |
| Database             | PostgreSQL              |
| Authentication       | JWT, OTP                |
| Cloud                | Firebase, AWS           |
| QR                   | Dynamic QR Code         |
| Push Notifications   | Firebase Cloud Messaging |

---

## Design Guidelines

### Color Palette

| Role            | Color     |
| --------------- | --------- |
| Primary Green   | `#2E7D32` |
| Secondary Green | `#66BB6A` |
| Background      | `#FFFFFF` |
| Cards           | `#F8F9FA` |
| Success         | `#4CAF50` |
| Warning         | `#FFC107` |
| Danger          | `#E53935` |
| Text            | `#212121` |
| Secondary Text  | `#616161` |
| Borders         | `#E0E0E0` |

### Typography

- **Font:** Poppins
- **Headings:** Bold
- **Body:** Regular
- **Buttons:** Medium

### UI Style

- Minimalist
- White background with green accents
- Rounded corners (12–16 px)
- Soft shadows
- Large cards for statistics
- Clean government-style dashboard
- Modern icons
- Responsive for mobile, tablet, and desktop
- Smooth animations
- Accessible with high color contrast

---

## MVP Features

### Buyer App

- User registration and login
- Aadhaar verification (mock or API)
- QR code generation
- Dashboard with alcohol limits
- Purchase history
- Rewards
- Notifications

### Seller App

- Seller login
- QR scanner
- Buyer verification
- Alcohol purchase approval or rejection
- Transaction history
- Compliance score
- Seller rewards

### Government Dashboard

- Buyer and seller management
- Alcohol limit configuration
- Anonymous analytics dashboard
- Reward management
- Reports and exports

---

## AI Builder Instructions

Build **three separate applications** that share the same backend:

1. **Buyer Mobile App (Flutter)** — for consumers
2. **Seller Mobile App (Flutter)** — for licensed alcohol retailers
3. **Government Web Dashboard (Responsive Web)** — for administrators and policymakers

Use a **white and green color scheme**, modern government-grade UI, rounded cards, responsive layouts, and smooth transitions. Follow Material Design 3 principles. Ensure role-based authentication, secure APIs, and reusable components throughout the system. The interface should feel clean, trustworthy, and easy to use rather than overly colorful or game-like.
