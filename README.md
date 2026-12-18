# PrintEase – Internal Document Printing System
PrintEase is a secure, web-based platform designed for internal use within an organization to manage and process document printing requests. Users can upload PDF files, choose print preferences (e.g., number of copies, page size, color, single/double-sided), and submit orders for printing. Admins can view and manage all incoming print requests.

The system supports Google Drive integration for file storage, role-based access (User/Admin), and detailed document metadata tracking. Built with a modern tech stack (React, Node.js, Express, MongoDB), PrintEase ensures a smooth and reliable print workflow for office environments.


## Features of Version 1: (OLD)
*  **Role-Based Access**: Separate dashboards and permissions for Users and Admins
*  **PDF Upload**: Upload documents directly for printing, with metadata extraction
*  **Print Customization**: Set number of copies, paper size, color mode, and single/double-sided options
*  **Google Drive Integration**: Store and manage uploaded files securely on Google Drive
*  **Admin Panel**: View, filter, and manage all incoming print requests
*  **Document Metadata**: Automatically extract and display PDF properties like page count, title, author
*  **Request Tracking**: Track status of each document (e.g., pending, printed, rejected)
*  **Modern Tech Stack**: Built with React (frontend), Node.js + Express (backend), and MongoDB (database)

## Features of Version 2: (NEW)
* **Dynamic Print Pricing** – Admins can set separate per-page rates for black-and-white and color prints.
* **Automatic Cost Calculation** – Print estimates update based on PDF page count, copies, and print type.
* **Wallet Payments** – Customers can pay for print jobs using their PrintEase wallet balance.
* **Admin Wallet Management** – Admins can recharge customer wallets and monitor wallet balances.
* **Account Contact Details** – Users can manage their email and phone number for order verification.
* **Payment Processing** – Supports wallet deductions and Razorpay-based payment infrastructure.
* **Payment Dashboard** – Admins can view all transactions, payment statuses, dates, and collected totals.
* **Payment History** – Customers can view their previous payment records.
* **Enhanced Order Dashboard** – Displays order ID, customer details, copies, print sides, and delivery status.
* **Printable Document Management** – Admins can view and download uploaded documents directly from Google Drive.
* **Order Status Workflow** – Admins can mark jobs as Printed or Delivered.
* **Customer Order Tracking** – Users can track orders as In Progress, Printed, or Delivered.
* **Contact Verification** – Valid email and phone details are required before placing print orders.
* **Improved User Interface** – Redesigned responsive pages for printing, wallets, accounts, orders, and payments.
* **Secure Balance Validation** – Prevents wallet payments when the account balance is insufficient.
* **Centralized Pricing Configuration** – Current print rates are stored on the server instead of being fixed in the frontend.

  ## Demo of Version 1: (OLD)
   https://github.com/user-attachments/assets/1f616ea4-f3b5-4d57-b880-c5fd1b6c58f1
