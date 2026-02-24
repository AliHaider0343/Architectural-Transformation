# Veritas Platform — Architecture Evolution

AI Medical-Legal Case Processing System · AWS Infrastructure

Interactive before/after architecture diagrams built in React (JSX).

## Overview

Visual companion to the written architectural justification for the Veritas platform redesign — from monolithic to event-driven architecture.

**Before:** Monolithic ECS · $900+/mo fixed · Max 3-4 cases · Frequent OOM  
**After:** Event-driven · $27/mo fixed + $0.50/case · 1000s concurrent · Zero failures

## Architectural Decisions

1. Queue-based dispatch with ephemeral Fargate workers
2. Lambda rejected (15-min limit vs. multi-day execution)
3. Centralized PgBouncer (500:1 connection ratio)
4. S3 intermediate write buffer
5. Streaming memory management (-70% peak RAM)
6. Stage-level checkpointing with 3× retry

## Usage

This is a React (JSX) component. Render it in any React environment or paste into Claude artifacts for interactive viewing.
