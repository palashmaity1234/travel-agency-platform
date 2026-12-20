TRAVEL AGENCY WEBSITE & MANAGEMENT SYSTEM
Functional Requirement Specification (FRS)
Document Type: Software Functional Requirement Specification
Project: Travel Agency Digital Platform
Version: 1.0
Status: Initial Development Specification
Target Market: Domestic Tourism – India
Business Model: Hybrid Travel Agency
Booking Model: Enquiry → Quotation → Confirmation → Travel Arrangement
Target Development Budget: ₹1–3 lakh
Target Launch: 1–3 months
Reference UI: User-provided tropical beach travel website design

1. PROJECT OVERVIEW
1.1 Project Objective
The objective is to develop a complete, responsive, SEO-friendly travel agency website with an integrated administrative management system.
The platform shall enable the travel agency to:
1.Publish domestic travel packages.
2.Publish destination information.
3.Publish travel blogs and articles.
4.Attract customers through Google and social media.
5.Receive travel enquiries.
6.Prepare customised travel itineraries.
7.Generate and send quotations.
8.Manage customer information.
9.Arrange hotel accommodation.
10.Arrange flight, train and bus tickets through authorised suppliers.
11.Coordinate local transportation.
12.Manage bookings and reservations.
13.Track customer payments.
14.Track supplier payments and expenses.
15.Generate booking-wise profitability reports.
16.Maintain customer travel history.
17.Manage marketing campaigns.
18.Provide customers with travel documents and updates.
The system shall provide two primary interfaces:
A. Public Website
Accessible to all internet users.
Used for destination discovery, blogs, packages and travel enquiries.
B. Administrative Portal
Accessible only to authorised users.
Used for managing website content, customers, enquiries, quotations, bookings, suppliers and finances.
1.2 Business Objectives
The platform shall focus on five major business objectives:
Customer acquisition through content marketing.
Conversion of enquiries into confirmed bookings.
Efficient coordination of travel services.
Centralised management of customers and suppliers.
Monitoring of revenue, expenses and profitability.
1.3 Project Scope
The initial system shall support:
Domestic tourism within India.
Individual travellers.
Families and couples.
Group tours.
Customised travel packages.
Hotel reservations.
Transportation arrangements.
Flight, train and bus ticket coordination.
Travel assistance and destination information.
International tourism may be introduced in a subsequent phase.

2. USER TYPES AND ACCESS CONTROL
The system shall support role-based access control.
2.1 Public Visitor
A public visitor is an individual who visits the website without registering.
Permitted activities:
View homepage.
Browse destinations.
Browse packages.
Read blogs.
View galleries.
Search packages.
Submit travel enquiries.
Request customised itineraries.
Contact the agency.
Subscribe to newsletters.
Share content through social media.
2.2 Registered Customer
A registered customer shall be able to:
Manage personal information.
View submitted enquiries.
View quotations.
Accept quotations.
View booking details.
View payment information.
Download invoices.
Download travel vouchers.
Upload requested documents.
Submit cancellation requests.
Submit reviews.
View previous trips.
2.3 Super Administrator
The Super Administrator shall have complete access to the system.
Responsibilities:
Manage all users.
Manage permissions.
Manage packages.
Manage destinations.
Manage blogs.
Manage enquiries.
Manage bookings.
Manage suppliers.
Manage financial information.
View all reports.
Manage system configuration.
View audit logs.
2.4 Content Manager
Responsibilities:
Create blogs.
Edit blogs.
Upload images.
Manage destinations.
Manage website banners.
Manage package descriptions.
Manage SEO information.
Publish or schedule content.
2.5 Sales Executive
Responsibilities:
View assigned enquiries.
Contact customers.
Update enquiry status.
Prepare quotations.
Schedule follow-ups.
Update customer preferences.
Convert enquiries into bookings.
2.6 Booking and Operations Executive
Responsibilities:
Manage confirmed bookings.
Arrange hotels.
Coordinate transportation.
Coordinate ticketing.
Manage supplier confirmations.
Generate travel vouchers.
Update booking status.
2.7 Accounts Executive
Responsibilities:
Record customer payments.
Record supplier payments.
Manage expenses.
Generate invoices.
Track outstanding amounts.
Process refunds.
View financial reports.
All permissions shall be configurable by the Super Administrator.

3. UI/UX DESIGN REQUIREMENTS
3.1 Design Reference
The uploaded reference image shall be treated as the primary design reference.
The development team shall preserve its overall visual character.
Colour Palette
Element	Colour
Primary blue	#073F83
Deep navy	#173B57
Sky blue	#DDF3FC
White	#FFFFFF
Body text	#333333
Secondary text	#667085
Border	#E5E7EB
Typography
Headings: Elegant serif font.
Body text: Modern sans-serif font.
Buttons: Medium-weight sans-serif.
Navigation: Clean and readable sans-serif.
Suggested fonts:
Playfair Display for headings.
Inter for body content.
3.2 Responsive Requirements
The website shall support:
Desktop: 1440px and above.
Laptop: 1024px–1439px.
Tablet: 768px–1023px.
Mobile: 320px–767px.
The layout shall automatically adjust according to screen size.
On mobile:
Navigation shall become a hamburger menu.
Package cards shall display vertically or in a horizontal swipe carousel.
Search fields shall stack vertically.
Buttons shall be touch-friendly.
Images shall maintain suitable proportions.
Forms shall be easy to complete.
3.3 Common Design Components
The following components shall be reusable:
Header.
Navigation menu.
Footer.
Primary button.
Secondary button.
Search input.
Dropdown.
Date picker.
Package card.
Destination card.
Blog card.
Image gallery.
Enquiry form.
Modal popup.
Confirmation message.
Pagination.
Breadcrumb.
Loading indicator.
Error message.
Success notification.

4. PUBLIC WEBSITE FUNCTIONAL REQUIREMENTS
4.1 Homepage
The homepage shall follow the layout of the provided reference design.
FR-HOME-001: Header
The header shall contain:
Company logo.
Home.
Destinations.
Packages.
Visa (configurable and initially optional).
About Us.
Contact Us.
Book Now.
The header shall remain consistent across all public pages.
FR-HOME-002: Logo Management
The administrator shall be able to:
Upload a company logo.
Replace the existing logo.
Configure logo dimensions.
Upload a mobile-specific logo if required.
FR-HOME-003: Hero Banner
The homepage shall display a large travel-themed hero banner.
The banner shall support:
Background image.
Main heading.
Supporting description.
Explore Packages button.
Plan Your Trip button.
All text and images shall be manageable through the admin panel.
FR-HOME-004: Banner Management
The administrator shall be able to:
Add banners.
Edit banners.
Upload images.
Configure text.
Set button labels.
Configure button URLs.
Enable or disable banners.
Set display order.
Multiple banners may be supported in future versions.
FR-HOME-005: Travel Search Bar
The homepage shall provide a search component containing:
1.Destination.
2.Travel date.
3.Number of travellers.
4.Budget.
5.Search Trips button.
Destination shall support searchable dropdown selection.
Travel date shall support date selection.
Traveller selection shall support:
Adults.
Children.
Infants, if applicable.
Budget shall support predefined ranges and a custom range in the advanced version.
Upon submission, the system shall redirect to the package listing page with the selected filters applied.
FR-HOME-006: Popular Packages
The homepage shall display selected popular packages.
Each package card shall display:
Package image.
Package name.
Destination.
Duration.
Starting price.
Included services summary.
View Details button.
The administrator shall control which packages appear in this section.
FR-HOME-007: Why Choose Us
The section shall contain configurable company highlights.
Examples:
Happy Travellers.
Available Tour Packages.
Secure Booking Assistance.
Customer Support.
All figures and descriptions must be configurable. The system shall not display invented business statistics.
FR-HOME-008: Additional Homepage Sections
The homepage shall support:
Featured destinations.
Special offers.
Travel blog highlights.
Customer testimonials.
Photo gallery.
Newsletter subscription.
Contact CTA.
Footer.
The administrator shall be able to enable, disable and reorder supported sections.

5. DESTINATION MANAGEMENT
5.1 Destination Listing
The website shall display all active destinations.
Each destination card shall contain:
Destination photograph.
Destination name.
State or region.
Short description.
Starting package price, if available.
Explore Destination button.
FR-DEST-001: Destination Categories
Destinations shall be classified into:
Hill Stations.
Beaches.
Heritage.
Wildlife.
Religious Tourism.
Adventure.
Weekend Getaways.
Nature and Wildlife.
City Tourism.
Categories shall be configurable.
FR-DEST-002: Destination Detail Page
Each destination shall have an individual detail page.
The page shall display:
1.Destination name.
2.Main photograph.
3.Introduction.
4.Overview.
5.Best time to visit.
6.How to reach.
7.Nearest airport.
8.Nearest railway station.
9.Popular attractions.
10.Local experiences.
11.Accommodation information.
12.Food information.
13.Estimated travel budget.
14.Related packages.
15.Related blogs.
16.Photo gallery.
17.Customer reviews.
18.Enquiry CTA.
FR-DEST-003: Destination Administration
The administrator shall be able to:
Add destinations.
Edit destinations.
Upload photographs.
Add descriptions.
Add attractions.
Assign categories.
Link packages.
Link blogs.
Configure SEO details.
Publish or unpublish destinations.
FR-DEST-004: Destination SEO
Each destination shall support:
SEO title.
Meta description.
URL slug.
Image alt text.
Social sharing image.
Canonical URL.

6. TRAVEL PACKAGE MANAGEMENT
This module shall be the primary commercial module of the website.
6.1 Package Listing
The package listing page shall display available packages in card format.
Each card shall contain:
Package photograph.
Package name.
Destination.
Duration.
Starting price.
Package type.
View Details button.
6.2 Package Search and Filters
Customers shall be able to filter packages using:
Destination.
State.
Duration.
Budget.
Package category.
Travel season.
Hotel category.
Group or private tour.
Fixed departure date.
Sorting shall support:
Price low to high.
Price high to low.
Recently added.
Popular packages.
6.3 Package Categories
The system shall support:
Family Packages.
Honeymoon Packages.
Adventure Packages.
Group Packages.
Weekend Packages.
Pilgrimage Packages.
Budget Packages.
Luxury Packages.
Corporate Packages.
Customised Packages.
6.4 Package Creation
The administrator shall be able to create packages using a structured form.
Package Basic Information
Field	Requirement
Package ID	Auto-generated
Package name	Mandatory
Package code	Unique
Destination	Mandatory
Package category	Mandatory
Duration	Days and nights
Short description	Mandatory
Full description	Rich text
Starting price	Mandatory
Currency	INR initially
Main image	Mandatory
Gallery	Multiple images
Package status	Draft/Published
Featured	Yes/No
Package Details
Additional fields:
Minimum travellers.
Maximum travellers.
Child policy.
Accommodation category.
Meal plan.
Transportation type.
Included services.
Excluded services.
Available dates.
Cancellation policy.
Booking terms.
6.5 Day-Wise Itinerary
The administrator shall be able to create an itinerary for each day.
Fields:
Day number.
Day title.
Destination.
Activity description.
Hotel/accommodation.
Meal information.
Transportation.
Sightseeing.
Overnight stay.
The administrator shall be able to add, edit, delete and reorder itinerary days.
The public website shall display the itinerary in an expandable format.
6.6 Package Pricing
The system shall support:
Per-person pricing.
Couple pricing.
Child pricing.
Single occupancy pricing.
Group pricing.
Seasonal pricing.
The initial implementation shall support a configurable starting price and manual quotation adjustments.
6.7 Package Inclusions and Exclusions
Separate configurable lists shall be maintained.
Examples of inclusions:
Hotel accommodation.
Breakfast.
Airport pickup.
Sightseeing.
Local transfers.
Examples of exclusions:
Personal expenses.
Additional meals.
Optional activities.
Unspecified tickets.
6.8 Package Detail Page
The public package detail page shall display:
1.Package title.
2.Main photograph.
3.Image gallery.
4.Destination.
5.Duration.
6.Starting price.
7.Overview.
8.Day-wise itinerary.
9.Accommodation information.
10.Transportation.
11.Inclusions.
12.Exclusions.
13.Terms and conditions.
14.Cancellation policy.
15.Related packages.
16.Related blogs.
17.Customer reviews.
18.Request a Quote button.
19.WhatsApp enquiry button.
6.9 Package Administration
The administrator shall be able to:
Create packages.
Edit packages.
Duplicate existing packages.
Delete or archive packages.
Upload photographs.
Manage pricing.
Manage itinerary.
Assign destinations.
Configure package categories.
Publish/unpublish packages.
Mark packages as featured.
Deletion of packages linked to historical bookings shall be restricted. Archiving shall be used instead.

7. CUSTOM TRIP PLANNER
7.1 Purpose
Customers shall be able to submit requirements for trips that are not available as predefined packages.
FR-TRIP-001: Custom Trip Form
Fields:
Customer name.
Mobile number.
Email.
Starting location.
Destination.
Departure date.
Return date.
Number of adults.
Number of children.
Budget.
Hotel preference.
Transportation preference.
Trip type.
Special requirements.
FR-TRIP-002: Trip Type
Options:
Family.
Couple.
Honeymoon.
Friends.
Solo.
Group.
Corporate.
FR-TRIP-003: Hotel Preference
Options:
Budget.
Standard.
Deluxe.
Premium.
Luxury.
FR-TRIP-004: Enquiry Generation
Upon submission:
1.Validate mandatory fields.
2.Generate enquiry ID.
3.Save enquiry.
4.Send confirmation to customer.
5.Notify administrator.
6.Display successful submission message.
FR-TRIP-005: Custom Itinerary Preparation
The administrator shall be able to prepare a customised itinerary against an enquiry.
The itinerary shall support:
Day-wise activities.
Hotels.
Transportation.
Meals.
Sightseeing.
Additional services.

8. TRAVEL BLOG MANAGEMENT SYSTEM
8.1 Blog Listing
The website shall provide a dedicated blog section.
Each blog card shall display:
Featured image.
Blog title.
Short description.
Category.
Author.
Published date.
Read More button.
8.2 Blog Categories
Destination Guides.
Travel Tips.
Budget Travel.
Family Travel.
Honeymoon.
Adventure.
Food and Culture.
Weekend Trips.
Travel Experiences.
Seasonal Travel.
8.3 Blog Creation
The content manager shall be able to create blogs using a rich text editor.
Supported content:
Headings.
Paragraphs.
Bold and italic text.
Bullet lists.
Numbered lists.
Tables.
Hyperlinks.
Images.
Image captions.
Videos.
Embedded maps.
Quotes.
8.4 Blog Information
Fields:
Blog ID.
Title.
URL slug.
Featured image.
Summary.
Main content.
Author.
Category.
Tags.
Publish date.
Status.
SEO title.
Meta description.
8.5 Blog Publishing
The system shall support:
Draft.
Review.
Published.
Scheduled.
Archived.
8.6 Blog Detail Page
The public blog page shall display:
Blog title.
Featured image.
Author.
Published date.
Reading content.
Related destinations.
Related packages.
Related articles.
Social sharing links.
Enquiry CTA.
8.7 Blog-to-Package Conversion
The administrator shall be able to link one or more packages to a blog.
At the end of the blog, the website shall display related travel packages.
Example:
Blog: Best Places to Visit in Sikkim.
Related packages:
5-Day Sikkim Tour.
7-Day Sikkim Family Package.
Gangtok and Pelling Tour.

9. ENQUIRY MANAGEMENT AND CRM
9.1 Enquiry Sources
Enquiries may originate from:
Website.
Package pages.
Destination pages.
Blog pages.
WhatsApp.
Facebook.
Instagram.
Google.
Phone calls.
Referrals.
Manual administrative entry.
9.2 Enquiry Information
Each enquiry shall contain:
Enquiry ID.
Customer name.
Mobile.
Email.
Destination.
Travel date.
Number of travellers.
Budget.
Package reference.
Enquiry source.
Enquiry date.
Assigned employee.
Status.
Remarks.
9.3 Enquiry Status
The following statuses shall be supported:
1.New.
2.Assigned.
3.Contacted.
4.Requirements Collected.
5.Quotation in Preparation.
6.Quotation Sent.
7.Follow-up Required.
8.Negotiation.
9.Converted.
10.Lost.
11.Closed.
9.4 Lead Assignment
The administrator shall be able to assign enquiries to employees.
The assigned employee shall receive a notification.
9.5 Duplicate Enquiry Detection
The system shall check existing enquiries using:
Mobile number.
Email.
Travel dates.
Destination.
Possible duplicates shall be highlighted.
The administrator shall decide whether to merge or maintain separate enquiries.
9.6 Follow-Up Management
Each enquiry shall support:
Follow-up date.
Follow-up time.
Follow-up method.
Notes.
Employee.
Follow-up result.
Overdue follow-ups shall be highlighted in the dashboard.
9.7 Enquiry History
The system shall maintain a complete activity history.
Examples:
Enquiry received.
Assigned to employee.
Customer contacted.
Requirements updated.
Quotation generated.
Quotation sent.
Follow-up completed.
Booking confirmed.

10. QUOTATION MANAGEMENT
10.1 Quotation Creation
The sales executive shall be able to generate a quotation against an enquiry.
The quotation shall include:
Customer information.
Destination.
Travel dates.
Traveller information.
Itinerary.
Hotel details.
Transportation.
Ticket details.
Meals.
Activities.
Other services.
10.2 Cost Components
The quotation shall support multiple cost items.
Component	Description
Hotel	Accommodation cost
Flight	Flight tickets
Train	Train tickets
Bus	Bus tickets
Cab	Transportation
Meals	Meal charges
Sightseeing	Activity charges
Guide	Guide fees
Insurance	Insurance, if applicable
Service fee	Agency service charge
Other	Additional costs
10.3 Automatic Calculation
The system shall calculate:
Subtotal = Sum of quotation items.
Discounted amount = Subtotal − Discount.
Final quotation amount = Discounted amount + Applicable taxes and additional charges.
Tax calculations shall be configurable according to the applicable business and GST treatment.
10.4 Quotation PDF
The system shall generate a branded PDF.
The PDF shall contain:
Agency logo.
Agency contact details.
Quotation number.
Quotation date.
Validity date.
Customer details.
Travel dates.
Traveller details.
Itinerary.
Hotel details.
Price breakdown.
Inclusions.
Exclusions.
Payment terms.
Cancellation terms.
Contact details.
10.5 Quotation Status
Draft.
Sent.
Viewed, if tracked through a supported link.
Accepted.
Rejected.
Expired.
Revised.
10.6 Quotation Revision
The system shall support multiple quotation versions.
Previous versions shall remain available for historical reference.

11. BOOKING MANAGEMENT
11.1 Booking Creation
A confirmed quotation shall be convertible into a booking.
The booking shall receive a unique booking number.
11.2 Booking Information
Booking ID.
Enquiry ID.
Quotation ID.
Customer.
Destination.
Package.
Travel dates.
Traveller details.
Agreed price.
Advance amount.
Balance amount.
Booking status.
Payment status.
Assigned coordinator.
11.3 Booking Status
Pending.
Awaiting Advance.
Confirmed.
Partially Confirmed.
Fully Confirmed.
In Progress.
Completed.
Cancelled.
11.4 Booking Services
Each booking shall support multiple services:
Accommodation.
Flight.
Train.
Bus.
Cab.
Sightseeing.
Meals.
Activities.
Insurance.
Each service shall have an independent confirmation status.
11.5 Booking Dashboard
The administrator shall be able to view:
Today's bookings.
Upcoming bookings.
Pending confirmations.
Partially confirmed bookings.
Completed trips.
Cancelled bookings.
11.6 Booking Documents
The system shall generate:
Booking confirmation.
Customer invoice.
Hotel voucher.
Transportation voucher.
Travel itinerary.
Payment receipt.

12. HOTEL AND ACCOMMODATION MANAGEMENT
12.1 Hotel Master
Fields:
Hotel ID.
Hotel name.
Destination.
Address.
Contact number.
Email.
Hotel category.
Description.
Images.
Supplier reference.
Status.
12.2 Room Management
Fields:
Room type.
Occupancy.
Meal plan.
Room rate.
Applicable seasonal rate.
Additional person charges.
Child policy.
12.3 Hotel Reservation
Each hotel reservation shall contain:
Booking ID.
Hotel ID.
Check-in.
Check-out.
Number of rooms.
Room types.
Guest names.
Supplier confirmation number.
Agreed cost.
Customer selling price.
Payment status.
Reservation status.
12.4 Hotel Confirmation
The system shall support:
Reservation requested.
Awaiting confirmation.
Confirmed.
Rejected.
Cancelled.
Hotel availability shall be treated as unconfirmed until the supplier provides confirmation.

13. TICKET MANAGEMENT
13.1 Flight Management
Fields:
Passenger name.
Airline.
Flight number.
PNR.
Departure airport.
Arrival airport.
Departure date and time.
Arrival date and time.
Ticket amount.
Supplier.
Ticket status.
13.2 Train Management
Fields:
Passenger name.
Train number.
Train name.
PNR.
Boarding station.
Destination station.
Journey date.
Class.
Seat/berth details.
Ticket status.
Ticket booking shall be performed through authorised booking channels.
13.3 Bus Management
Fields:
Operator.
Bus number or service reference.
Boarding point.
Drop point.
Journey date.
Passenger.
Seat number.
Ticket reference.
Ticket status.
13.4 Ticket Documents
The administrator shall be able to upload ticket PDFs and images against the relevant booking.
Customers shall be able to access approved documents through their account.

14. TRANSPORTATION MANAGEMENT
14.1 Vehicle Master
Fields:
Vehicle ID.
Vehicle registration.
Vehicle type.
Seating capacity.
Supplier.
Driver details.
Contact number.
Agreed rate.
Status.
14.2 Transportation Booking
Fields:
Booking ID.
Vehicle.
Pickup location.
Drop location.
Pickup date.
Pickup time.
Journey details.
Driver.
Supplier.
Cost.
Selling price.
Confirmation status.
14.3 Transportation Voucher
The system shall generate a printable voucher containing:
Customer name.
Booking ID.
Pickup information.
Vehicle details.
Driver contact.
Travel date.
Emergency contact.

15. VENDOR MANAGEMENT
15.1 Vendor Categories
Hotels.
Transport operators.
Local travel agents.
Ticketing agents.
Tour guides.
Activity providers.
Other service providers.
15.2 Vendor Master
Fields:
Vendor ID.
Business name.
Contact person.
Mobile.
Email.
Address.
Service category.
GST details, if applicable.
Bank details.
Payment terms.
Agreement documents.
Active/inactive status.
15.3 Vendor Rate Management
The system shall maintain:
Service.
Vendor.
Agreed price.
Effective date.
Expiry date.
Terms.
Notes.
15.4 Vendor Payment Tracking
The system shall track:
Total payable.
Advance paid.
Balance payable.
Payment date.
Payment reference.
Payment status.

16. CUSTOMER MANAGEMENT
16.1 Customer Registration
The system shall support:
Name.
Mobile.
Email.
Password.
OTP verification, where configured.
16.2 Customer Profile
Fields:
Customer ID.
Full name.
Mobile.
Email.
Address.
City.
State.
PIN code.
Date of birth, optional.
Communication preference.
16.3 Traveller Profiles
Customers shall be able to save traveller information.
Fields:
Traveller name.
Date of birth, if required.
Relationship.
Contact information.
Relevant travel-document information.
Sensitive document information shall only be collected when required for an actual travel service.
16.4 Customer Dashboard
Sections:
My Profile.
My Enquiries.
My Quotations.
My Bookings.
Upcoming Trips.
Previous Trips.
Payments.
Documents.
Reviews.
Support.

17. PAYMENT MANAGEMENT
17.1 Payment Collection
The system shall support:
Advance payment.
Partial payment.
Full payment.
Final balance.
Manual payment recording.
17.2 Payment Gateway
A payment gateway may be integrated with Razorpay or Cashfree.
Supported payment methods shall depend on the selected provider and merchant approval.
17.3 Payment Records
Fields:
Payment ID.
Booking ID.
Customer ID.
Amount.
Payment method.
Gateway reference.
Transaction ID.
Date.
Status.
17.4 Payment Status
Pending.
Initiated.
Successful.
Failed.
Refunded.
Partially Refunded.
17.5 Payment Reconciliation
The administrator shall be able to compare gateway transactions against internal payment records.
Duplicate transaction references shall be rejected.
Payment confirmation shall rely on verified gateway callbacks or server-side verification, not merely the customer's browser response.

18. FINANCIAL MANAGEMENT
18.1 Income Management
The system shall record:
Booking revenue.
Service charges.
Agency commission.
Other income.
18.2 Expense Management
The system shall record:
Hotel payments.
Ticket expenses.
Transportation expenses.
Supplier payments.
Marketing.
Employee expenses.
Office expenses.
Other expenses.
18.3 Booking-Wise Profitability
The system shall calculate:
Gross booking contribution = Customer booking amount − Direct supplier costs.
The system shall separately display additional overheads and net business profit where the required expense data is available.
18.4 Financial Reports
Daily collection.
Monthly collection.
Outstanding customer payments.
Vendor outstanding.
Booking-wise profit.
Package-wise profit.
Expense summary.
Refund summary.
Monthly income and expense report.
This module is an operational financial tracker, not a replacement for a complete statutory accounting or GST filing system.

19. SOCIAL MEDIA INTEGRATION
19.1 Social Media Links
The website shall support:
Facebook.
Instagram.
YouTube.
WhatsApp.
Pinterest.
LinkedIn.
The administrator shall manage social media URLs.
19.2 Social Sharing
Every blog, destination and package shall support:
WhatsApp sharing.
Facebook sharing.
Copy link.
Email sharing.
Other supported native sharing methods.
19.3 Campaign Tracking
The system shall record:
Campaign name.
Platform.
Campaign URL.
Campaign date.
Leads generated.
Enquiries received.
Bookings converted, where attribution is available.
UTM parameters shall be supported.
19.4 Social Media Publishing
The initial version shall support manual content preparation and sharing.
Automated publishing through official platform APIs may be added later, subject to platform permissions.

20. NOTIFICATION MANAGEMENT
20.1 Email Notifications
The system shall send email notifications for:
New enquiry.
Enquiry assignment.
Quotation sent.
Booking confirmation.
Payment confirmation.
Payment reminders.
Travel document availability.
Trip reminders.
Cancellation updates.
20.2 WhatsApp Notifications
WhatsApp Business integration may be used for:
Enquiry acknowledgement.
Quotation sharing.
Payment links.
Booking confirmations.
Travel reminders.
Support communications.
Approved message templates and customer consent shall be respected.
20.3 Notification Templates
The administrator shall be able to manage:
Template title.
Subject.
Message body.
Notification event.
Active/inactive status.

21. ADMIN DASHBOARD
21.1 Dashboard Summary
The dashboard shall display:
Total enquiries.
New enquiries.
Pending follow-ups.
Total quotations.
Confirmed bookings.
Upcoming trips.
Total collections.
Outstanding customer payments.
Vendor outstanding.
Total expenses.
Booking contribution.
21.2 Charts
The system shall support:
Monthly enquiries.
Monthly bookings.
Monthly revenue.
Destination-wise bookings.
Package-wise bookings.
Lead source distribution.
Enquiry conversion rate.
Cancellation trends.
21.3 Dashboard Filters
Date range.
Destination.
Package.
Booking status.
Lead source.
Dashboard data shall be based on actual system records.

22. WEBSITE CONTENT AND CMS
The administrator shall manage:
Homepage content.
About Us.
Contact Us.
Why Choose Us.
FAQs.
Terms and Conditions.
Privacy Policy.
Cancellation Policy.
Refund Policy.
Header.
Footer.
Banners.
Images.
Social media links.
All editable content shall be stored in the database or managed content storage rather than hardcoded into the frontend.

23. SEO REQUIREMENTS
Every public content page shall support:
SEO title.
Meta description.
URL slug.
Canonical URL.
Open Graph title.
Open Graph description.
Social sharing image.
Image alt text.
The website shall support:
XML sitemap.
Robots.txt.
Breadcrumbs.
Internal linking.
Structured data where applicable.
Google Search Console.
Google Analytics.
Search-friendly URLs.
Example URLs:
/destinations/darjeeling
/packages/darjeeling-gangtok-tour
/blog/best-places-to-visit-in-sikkim

24. SEARCH FUNCTIONALITY
The global search shall allow visitors to search:
Packages.
Destinations.
Blogs.
Search shall support partial keyword matching.
Search results shall be grouped by content type.
The package search shall preserve applied filters when the user navigates between listing and detail pages.

25. DOCUMENT MANAGEMENT
The system shall support uploading and storing:
Customer documents.
Quotations.
Invoices.
Tickets.
Hotel vouchers.
Travel itineraries.
Supplier agreements.
Payment receipts.
Supported formats shall include PDF, JPG, JPEG and PNG, with configurable file size limits.
Access shall be restricted according to user roles.
Sensitive customer documents shall not be publicly accessible through predictable file URLs.

26. REVIEW AND TESTIMONIAL MANAGEMENT
26.1 Customer Review
Customers shall be able to submit:
Rating.
Review title.
Review description.
Travel destination.
Travel date.
Photographs, optionally.
26.2 Review Approval
Reviews shall require administrator approval before public publication.
The administrator shall be able to:
Approve.
Reject.
Hide.
Edit display information.
Feature a testimonial.
The system shall distinguish verified bookings from unverified reviews.

27. CONTACT AND CUSTOMER SUPPORT
27.1 Contact Page
The contact page shall contain:
Agency name.
Address.
Phone.
WhatsApp.
Email.
Business hours.
Google Maps location, if configured.
Contact form.
27.2 Contact Form
Fields:
Name.
Mobile.
Email.
Subject.
Message.
Submissions shall be recorded in the administrative system.
27.3 Customer Support
The initial version shall support:
WhatsApp contact.
Email contact.
Phone contact.
Contact enquiry tracking.
A dedicated support ticketing system can be introduced in a later phase.

28. SECURITY REQUIREMENTS
The system shall implement:
1.HTTPS.
2.Secure password hashing.
3.Authentication.
4.Role-based authorisation.
5.Input validation.
6.SQL injection protection.
7.Cross-site scripting protection.
8.CSRF protection where applicable.
9.API rate limiting.
10.Secure file uploads.
11.Restricted document access.
12.Audit logs.
13.Session management.
14.Automated database backup.
15.Error logging.
16.Secure configuration management.
Administrative accounts shall support stronger authentication, preferably MFA.
Payment card information shall not be stored by the application.
Customer consent and applicable privacy requirements shall be implemented.

29. NON-FUNCTIONAL REQUIREMENTS
29.1 Performance
Homepage should target a loading time of 3 seconds or less under normal conditions.
Images shall be optimised.
Lazy loading shall be implemented.
Frequently accessed data may be cached.
Database queries shall be indexed appropriately.
29.2 Availability
Target availability: 99.5% monthly, subject to hosting infrastructure and maintenance arrangements.
29.3 Scalability
The system shall support future growth in:
Customers.
Packages.
Destinations.
Blogs.
Bookings.
Suppliers.
Employees.
29.4 Browser Compatibility
Support the current and recent versions of:
Google Chrome.
Microsoft Edge.
Firefox.
Safari.
29.5 Backup
Automated database backups.
Configurable backup retention.
Periodic restoration testing.
Separate backup storage.
29.6 Maintainability
Modular backend structure.
Reusable frontend components.
Centralised error handling.
API documentation.
Logging.
Version control.

30. TECHNICAL REQUIREMENTS
30.1 Proposed Technology Stack
Component	Technology
Frontend	Angular
Backend	ASP.NET Core Web API
Database	PostgreSQL
ORM	Entity Framework Core
Authentication	ASP.NET Identity / JWT
PDF	QuestPDF
Background Jobs	Hangfire
Image Storage	S3-compatible storage
Payment	Razorpay / Cashfree
Email	SMTP / transactional email service
WhatsApp	WhatsApp Business Platform
Hosting	Azure or suitable cloud hosting
Deployment	Docker, where appropriate
30.2 Application Architecture
The initial implementation shall follow a modular monolithic architecture.
Suggested backend modules:
1.Authentication.
2.User Management.
3.Customer Management.
4.Destination Management.
5.Package Management.
6.Blog Management.
7.Enquiry Management.
8.CRM.
9.Quotation Management.
10.Booking Management.
11.Hotel Management.
12.Ticket Management.
13.Transportation Management.
14.Vendor Management.
15.Payment Management.
16.Finance.
17.Notifications.
18.Reporting.
19.System Configuration.
30.3 Database Requirements
The database shall contain logically separated entities.
Suggested tables:
Authentication
Users
Roles
Permissions
UserRoles
RolePermissions
Customer
Customers
TravellerProfiles
CustomerDocuments
Destination
Countries
States
Cities
Destinations
DestinationCategories
DestinationImages
Attractions
Package
Packages
PackageCategories
PackageImages
PackageItineraries
PackageInclusions
PackageExclusions
PackagePricing
PackageDates
Blog
Blogs
BlogCategories
BlogTags
BlogImages
BlogPackageMappings
BlogDestinationMappings
Enquiry and CRM
Enquiries
EnquiryActivities
EnquiryAssignments
FollowUps
Quotation
Quotations
QuotationVersions
QuotationItems
QuotationItineraries
Booking
Bookings
BookingTravellers
BookingServices
BookingDocuments
BookingStatusHistory
Hotel
Hotels
HotelRooms
HotelRates
HotelReservations
Ticket
Tickets
FlightDetails
TrainDetails
BusDetails
Transportation
Vehicles
Drivers
TransportBookings
Vendor
Vendors
VendorServices
VendorRates
VendorPayments
Finance
Payments
Refunds
Expenses
Invoices
FinancialTransactions
Marketing
Campaigns
CampaignSources
Coupons
NewsletterSubscribers
System
Notifications
NotificationLogs
Attachments
AuditLogs
SystemSettings
All major business entities shall use primary keys, foreign keys, timestamps and appropriate status fields.

31. BUSINESS WORKFLOW
The complete business workflow shall be:
1.Customer visits website.
2.Customer reads a blog or views a package.
3.Customer submits an enquiry.
4.System generates enquiry ID.
5.Administrator receives notification.
6.Enquiry is assigned.
7.Sales executive contacts customer.
8.Customer requirements are collected.
9.Quotation is prepared.
10.Quotation is sent.
11.Customer accepts quotation.
12.Booking is created.
13.Customer pays advance.
14.Hotel reservations are requested.
15.Tickets are arranged.
16.Transportation is arranged.
17.Suppliers confirm their services.
18.Travel documents are prepared.
19.Customer receives vouchers and itinerary.
20.Remaining payment is collected.
21.Trip takes place.
22.Booking is marked completed.
23.Customer receives review request.
24.Customer feedback is recorded.
The system shall maintain the history of each step.

32. REPORTS
The following reports shall be available.
Business Reports
Daily enquiry report.
Monthly enquiry report.
Booking report.
Revenue report.
Destination-wise booking report.
Package-wise booking report.
Customer acquisition report.
Conversion report.
Operations Reports
Upcoming travel report.
Hotel confirmation report.
Ticket confirmation report.
Transportation confirmation report.
Pending supplier confirmation report.
Financial Reports
Customer payment report.
Outstanding payment report.
Vendor payment report.
Expense report.
Booking profitability report.
Refund report.
Marketing Reports
Lead source report.
Social media enquiry report.
Campaign performance report.
Blog traffic report, where analytics data is available.
Reports shall support date filtering and export to Excel or PDF where applicable.

33. ACCEPTANCE CRITERIA
The project shall be considered ready for launch when the following conditions are met.
1.Homepage matches the approved visual direction.
2.Website is responsive on mobile and desktop.
3.Destination pages work correctly.
4.Package listing and detail pages work correctly.
5.Search and filters return appropriate results.
6.Administrator can create and publish packages.
7.Administrator can create and publish blogs.
8.Customers can submit enquiries.
9.Enquiries are recorded correctly.
10.Enquiries can be assigned.
11.Follow-ups can be recorded.
12.Quotations can be generated.
13.Quotations can be downloaded as PDF.
14.Quotations can be linked to bookings.
15.Booking records can be managed.
16.Hotel and ticket records can be maintained.
17.Supplier records can be maintained.
18.Payments can be recorded.
19.Customer invoices can be generated.
20.Customers can access their permitted documents.
21.Admin dashboard displays accurate figures.
22.Reports can be generated.
23.Security and access-control tests pass.
24.Database backup and restoration are tested.
25.No critical defects remain open.

34. DEVELOPMENT PHASING AND PRIORITIES
Given the initial budget and launch target, development shall be prioritised.
Phase 1 – Essential Launch Platform
Priority: P0
Responsive homepage.
Header and footer.
Destination management.
Package management.
Package search.
Package details.
Blog CMS.
Enquiry forms.
Custom trip planner.
Admin login.
Enquiry management.
Basic CRM.
Quotation PDF.
WhatsApp contact.
Email notifications.
SEO fundamentals.
Phase 2 – Booking and Operations
Priority: P1
Customer login.
Customer dashboard.
Booking management.
Hotel management.
Ticket management.
Transportation management.
Supplier management.
Payment recording.
Invoice generation.
Travel vouchers.
Phase 3 – Business Automation
Priority: P2
Payment gateway.
Automated WhatsApp notifications.
Advanced financial reporting.
Social media API integration.
Advanced analytics.
Customer loyalty.
AI travel assistant.
AI content assistance.
Supplier API integration.
Phase 1 shall be delivered first. Phase 2 may be delivered progressively as the business begins receiving customers.

35. OUT-OF-SCOPE ITEMS FOR INITIAL RELEASE
The following are not mandatory for the first release:
1.Real-time airline inventory and ticket issuance.
2.Direct IRCTC booking integration.
3.Real-time hotel inventory synchronisation.
4.Multi-vendor marketplace.
5.Automatic supplier settlement.
6.Dedicated Android application.
7.Dedicated iOS application.
8.AI-powered autonomous booking.
9.International visa processing automation.
10.Advanced loyalty wallet.
11.Multi-currency accounting.
12.Full statutory accounting software.
These features may be introduced through separate enhancements.

36. DEPLOYMENT AND HANDOVER
The development team shall deliver:
1.Complete source code.
2.Frontend application.
3.Backend application.
4.Database scripts and migrations.
5.Deployment documentation.
6.API documentation.
7.Administrator manual.
8.Database backup procedure.
9.Application configuration guide.
10.Test reports.
11.Production deployment.
12.Domain and SSL configuration.
13.Administrator credentials.
14.Technical handover.
All source code, domain credentials and production infrastructure shall remain under the ownership and control of the travel agency.

37. PROJECT SUCCESS METRICS
After launch, the following metrics shall be monitored:
Website visitors.
Organic search visitors.
Package page views.
Blog readership.
Enquiries received.
Cost per enquiry.
Enquiry-to-quotation conversion.
Quotation-to-booking conversion.
Confirmed bookings.
Average booking value.
Revenue.
Booking contribution.
Repeat customers.
Customer satisfaction.
The objective is not just to publish travel information but to turn website traffic into profitable bookings.

38. FINAL DEVELOPMENT INSTRUCTION
The development team shall use the uploaded reference image as the primary UI/UX design reference.
The visual structure, colour combination, image presentation, typography, spacing, rounded cards and overall premium travel appearance shall be maintained.
However, the reference image is a design prototype. All displayed packages, prices, statistics, images, navigation elements and content shall be dynamically managed through the application.
The system shall not contain hardcoded business information that requires a developer to change ordinary website content.
The application shall be designed with modularity, security, maintainability and future scalability in mind.
Primary development principle:
Build a visually attractive travel discovery website connected to a practical travel agency management system. The website shall generate leads, while the administrative system shall manage the complete customer journey from first enquiry to completed travel.
END OF FUNCTIONAL REQUIREMENT SPECIFICATION