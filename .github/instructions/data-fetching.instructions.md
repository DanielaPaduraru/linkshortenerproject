---
description: Read this file to understand how to fetch data in the project.
---

# Data Fetching Instructions

This document provides guidelines on how to fetch data in the project. Follow these instructions to ensure consistency and best practices.

## 1. Use server components for data fetching

In Next.js, ALWAYS use server components for data fetching. Server components are the recommended way to fetch data. NEVER use client components for data fetching.

## 2. Data fetching methods

ALWAYS use the helper functions in the /data directory to fetch data. NEVER fetch data directly in the components. This ensures that data fetching logic is centralized and reusable.

ALL helper functions in the /data directory should use Drizzle ORM for database interactions.
